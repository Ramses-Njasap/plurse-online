// src/app/actions/channel_partners.ts

"use server";

import { createClient } from "@supabase/supabase-js";
import { whichUser, COOKIE_NAME } from "@/app/utils/auth";
import { cookies } from "next/headers";
import { SignJWT } from "jose";

import { sendChannelPartnerWelcomeEmail } from "@/lib/services/emails/new-channel-partner";

// ============================================================
// ENVIRONMENT CONFIGURATION
// ============================================================

const rawSecret = process.env.JWT_SECRET;

if (!rawSecret) {
    throw new Error("JWT_SECRET environment variable is required.");
}

const JWT_SECRET = new TextEncoder().encode(rawSecret);


// ============================================================
// SUPABASE ADMIN CLIENT
// ============================================================

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error("Supabase server environment variables are missing.");
}

const supabaseAdmin = createClient(
    supabaseUrl,
    supabaseServiceRoleKey,
    {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    }
);


// ============================================================
// CHANNEL PARTNER CONFIGURATION (price and duration live on the server only)
// ============================================================

const CHANNEL_PARTNER_AMOUNT = 4000;
const CHANNEL_PARTNER_DURATION_DAYS = 90;


// ============================================================
// RESPONSE TYPES
// ============================================================

export type InitiatePurchaseResponse =
    | {
        success: true;
        /** null on a dry run when no Pending transaction exists yet */
        transactionId: string | null;
        /** true when a payment was already received for this transaction and only activation is missing */
        paymentClaimed: boolean;
    }
    | {
        success: false;
        message: string;
    };

export type FinalizePurchaseResponse =
    | { success: true; message: string }
    | { success: false; message: string };

interface RpcResult {
    success: boolean;
    message?: string;
    code?: string;
    transaction_id?: string | null;
    payment_claimed?: boolean;
    valid_from?: string | null;
    valid_to?: string | null;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));


// ============================================================
// 1. CHECK CHANNEL PARTNER STATUS
// ============================================================

/**
 * A user is an active channel partner only when BOTH are true:
 *  - user_profiles.is_channel_partner is TRUE (admins can revoke by toggling it)
 *  - their channel_partners period is currently running
 *
 * The database is the source of truth. The JWT claim is NOT used here.
 */
export async function checkChannelPartnerStatus(): Promise<boolean> {

    const session = await whichUser.info;

    if (!session) {
        return false;
    }

    try {

        const { data: profile, error: profileError } = await supabaseAdmin
            .from("user_profiles")
            .select("is_channel_partner")
            .eq("id", session.id)
            .maybeSingle();

        if (profileError || !profile || profile.is_channel_partner !== true) {
            return false;
        }

        const { data: partner, error: partnerError } = await supabaseAdmin
            .from("channel_partners")
            .select("valid_from, valid_to")
            .eq("user_id", session.id)
            .maybeSingle();

        if (partnerError || !partner) {
            return false;
        }

        const now = new Date();

        return (
            new Date(partner.valid_from) <= now &&
            new Date(partner.valid_to) > now
        );

    } catch (error) {

        console.error("[CHANNEL_PARTNER_STATUS]", error);
        return false;
    }
}


// ============================================================
// 2. INITIATE (eligibility check, optionally creates the Pending transaction)
// ============================================================

/**
 * dryRun = true : only checks eligibility (use when the user clicks the button).
 * dryRun = false: also creates or reuses the Pending transaction (use when the user presses Pay).
 *
 * Nothing is granted here. Access is only written by finalize.
 */
export async function initiateChannelPartnerPurchaseAction(
    dryRun: boolean = false
): Promise<InitiatePurchaseResponse> {

    const session = await whichUser.info;

    if (!session) {
        return {
            success: false,
            message: "Your session has expired. Please sign in again before paying.",
        };
    }

    try {

        const { data, error } = await supabaseAdmin.rpc(
            "initiate_channel_partner_purchase",
            {
                p_user_id: session.id,
                p_amount: CHANNEL_PARTNER_AMOUNT,
                p_duration_days: CHANNEL_PARTNER_DURATION_DAYS,
                p_dry_run: dryRun,
            }
        );

        if (error) {
            console.error("[CHANNEL_PARTNER_INITIATE_RPC]", error);
            return {
                success: false,
                message: "We could not start your purchase. You have not been charged. Please try again.",
            };
        }

        const result = (Array.isArray(data) ? data[0] : data) as RpcResult | null;

        if (!result || !result.success) {
            return {
                success: false,
                message: result?.message || "We could not start your purchase. You have not been charged.",
            };
        }

        return {
            success: true,
            transactionId: result.transaction_id ?? null,
            paymentClaimed: result.payment_claimed === true,
        };

    } catch (error) {

        console.error("[CHANNEL_PARTNER_INITIATE]", error);

        return {
            success: false,
            message: "We could not start your purchase. You have not been charged. Please try again.",
        };
    }
}


// ============================================================
// 3. VERIFY THE PAYMENT WITH THE GATEWAY
// ============================================================

/**
 * TODO (required before this is safe in production):
 * confirm with Fapshi that the payment behind this transaction really succeeded,
 * for the right amount, before activating anything. Until this is implemented,
 * the client reporting "payment succeeded" is trusted, which means any signed-in
 * user can call the finalize action and get activated for free.
 *
 * Best practice: do this check in your Fapshi webhook (api/webhooks/fapshi) and
 * call finalize_channel_partner_purchase from there with p_recover_failed = true.
 */
async function verifyGatewayPayment(
    _transactionId: string,
    _gatewayReference?: string
): Promise<{ confirmed: boolean; reason?: string }> {
    return { confirmed: true };
}


// ============================================================
// 4. FINALIZE (after payment: activate or renew)
// ============================================================

export async function finalizeChannelPartnerPurchaseAction(
    transactionId: string,
    gatewayReference?: string
): Promise<FinalizePurchaseResponse> {

    const session = await whichUser.info;

    if (!session) {
        return {
            success: false,
            message: "Authentication failed. Session missing.",
        };
    }

    if (!transactionId || typeof transactionId !== "string") {
        return {
            success: false,
            message: "Missing transaction reference.",
        };
    }

    const supportNote =
        `If you were charged, do not pay again. Click the button once more to retry activation, or contact support with reference ${transactionId}.`;

    try {

        const verification = await verifyGatewayPayment(transactionId, gatewayReference);

        if (!verification.confirmed) {
            return {
                success: false,
                message: verification.reason || "We could not confirm your payment.",
            };
        }

        // One retry loop for transport errors only. Business rejections are not retried.
        const rpcArgs = {
            p_user_id: session.id,
            p_transaction_id: transactionId,
            p_gateway_reference: gatewayReference ?? null,
            p_recover_failed: false,
        };

        let data: unknown = null;
        let rpcError: unknown = null;

        for (let attempt = 1; attempt <= 3; attempt++) {

            const response = await supabaseAdmin.rpc("finalize_channel_partner_purchase", rpcArgs);

            data = response.data;
            rpcError = response.error;

            if (!rpcError) break;

            console.error(`[CHANNEL_PARTNER_FINALIZE_RPC] attempt ${attempt} failed:`, rpcError);

            if (attempt < 3) {
                await sleep(500 * 2 ** (attempt - 1));
            }
        }

        if (rpcError) {
            return {
                success: false,
                message: `We received your payment but could not activate your account yet. ${supportNote}`,
            };
        }

        const result = (Array.isArray(data) ? data[0] : data) as RpcResult | null;

        if (!result || !result.success) {
            return {
                success: false,
                message: `${result?.message || "Activation failed."} ${supportNote}`,
            };
        }


        // ====================================================
        // UPDATE SESSION JWT
        // ====================================================

        const cookieStore = await cookies();

        const updatedPayload = {
            ...session,
            isChannelPartner: true,
        };

        const updatedJwt = await new SignJWT(updatedPayload)
            .setProtectedHeader({
                alg: "HS256",
            })
            .setIssuedAt()
            .setExpirationTime("7d")
            .sign(JWT_SECRET);

        cookieStore.set(COOKIE_NAME, updatedJwt, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });


        // ====================================================
        // SEND WELCOME EMAIL
        // ====================================================

        if (session.email && result.valid_to) {

            sendChannelPartnerWelcomeEmail(
                {
                    to: session.email,
                    userName:
                        session.email.split("@")[0] || "Partner",
                    validTo: result.valid_to,
                },
                3
            ).catch((emailError) => {

                console.error(
                    `[PARTNER_WELCOME] Email delivery failure for ${session.email}:`,
                    emailError
                );

            });

        }

        return {
            success: true,
            message: "Welcome aboard! Your Channel Partner account is now active.",
        };

    } catch (error: unknown) {

        console.error("[CHANNEL_PARTNER_FINALIZE]", error);

        return {
            success: false,
            message: `Something went wrong while activating your account. ${supportNote}`,
        };
    }
}


// ============================================================
// 5. FAIL (payment cancelled or declined)
// ============================================================

/**
 * Marks the Pending transaction as Failed. Safe to call more than once.
 * Transactions whose payment was already claimed are left alone.
 */
export async function failChannelPartnerPurchaseAction(
    transactionId: string,
    reason: string = "Payment was cancelled or did not complete."
): Promise<{ success: boolean }> {

    const session = await whichUser.info;

    if (!session || !transactionId) {
        return { success: false };
    }

    try {

        const { data, error } = await supabaseAdmin.rpc(
            "fail_channel_partner_purchase",
            {
                p_user_id: session.id,
                p_transaction_id: transactionId,
                p_error_message: reason,
            }
        );

        if (error) {
            console.error("[CHANNEL_PARTNER_FAIL_RPC]", error);
            return { success: false };
        }

        const result = (Array.isArray(data) ? data[0] : data) as RpcResult | null;

        return { success: result?.success === true };

    } catch (error) {

        console.error("[CHANNEL_PARTNER_FAIL]", error);
        return { success: false };
    }
}