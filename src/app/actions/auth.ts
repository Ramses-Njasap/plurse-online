
"use server";

import { sendSignupOtpEmail } from "@/lib/services/emails/signup";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export type SignupResponse = {
    success: boolean;
    message: string;
};

export async function registerUserAction(formData: {
    accountType: "individual" | "business";
    email: string;
    phone?: string;
    password?: string;
}): Promise<SignupResponse> {
    const { accountType, email, phone, password } = formData;

    const targetEmail = email.trim().toLowerCase();
    const targetPhone = phone?.trim() ? phone.trim() : null;

    if (!password) {
        return {
            success: false,
            message: "A password is required to register."
        };
    }

    if (!targetEmail) {
        return {
            success: false,
            message: "An email address is required."
        };
    }

    try {
        // A. Check whether the user already exists
        // in the custom users table.

        const { data: existingUser, error: fetchError } =
            await supabaseAdmin
                .from("users")
                .select("id, is_active")
                .eq("email", targetEmail)
                .maybeSingle();

        if (fetchError) throw fetchError;

        if (existingUser?.is_active) {
            return {
                success: false,
                message: "This email address is already registered."
            };
        }

        let authUserId: string | null = null;

        // B. Create the user in Supabase Auth.

        const { data: adminData, error: adminError } =
            await supabaseAdmin.auth.admin.createUser({
                email: targetEmail,
                password,
                email_confirm: true,
                user_metadata: {
                    accountType,
                    is_company: accountType === "business",
                    is_individual: accountType === "individual"
                }
            });

        if (adminError) {
            const isExistingAuthUser =
                adminError.code === "email_exists" ||
                adminError.message.toLowerCase().includes("already exists") ||
                adminError.message.toLowerCase().includes("already registered");

            if (isExistingAuthUser) {
                // Recover the existing Supabase Auth user.

                const { data: listData, error: listError } =
                    await supabaseAdmin.auth.admin.listUsers({
                        page: 1,
                        perPage: 1000
                    });

                if (listError) throw listError;

                const foundUser = listData.users.find(
                    (user) =>
                        user.email?.toLowerCase() === targetEmail
                );

                if (!foundUser) {
                    throw new Error(
                        "Existing authentication user could not be located."
                    );
                }

                authUserId = foundUser.id;
            } else {
                console.error(
                    "[SIGNUP] Supabase Auth user creation failed:",
                    adminError.message
                );

                throw adminError;
            }
        } else if (adminData?.user) {
            authUserId = adminData.user.id;
        }

        if (!authUserId) {
            throw new Error(
                "Failed to establish authorization context."
            );
        }

        // C. Generate a secure six-digit OTP.

        const generatedOtp = crypto
            .randomInt(100000, 1000000)
            .toString();

        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 1);

        // D. Save the OTP and registration details.

        if (!existingUser) {
            const { error: insertError } = await supabaseAdmin
                .from("users")
                .insert({
                    id: authUserId,
                    email: targetEmail,
                    phone: targetPhone,
                    is_business: accountType === "business",
                    is_individual: accountType === "individual",
                    is_active: false,
                    email_verified: false,
                    phone_verified: false,
                    otp: generatedOtp,
                    otp_expires_at: expiresAt.toISOString(),
                    last_otp_sent_at: new Date().toISOString(),
                    created_on: new Date().toISOString()
                });

            if (insertError) throw insertError;

        } else {
            const { error: updateError } = await supabaseAdmin
                .from("users")
                .update({
                    phone: targetPhone,
                    is_business: accountType === "business",
                    is_individual: accountType === "individual",
                    otp: generatedOtp,
                    otp_expires_at: expiresAt.toISOString(),
                    last_otp_sent_at: new Date().toISOString(),
                    updated_on: new Date().toISOString()
                })
                .eq("id", authUserId);

            if (updateError) throw updateError;
        }

        console.info(
            `[SIGNUP] OTP generated for ${targetEmail}. Expires at ${expiresAt.toISOString()}`
        );

        // E. Send the verification email.
        // Await the operation to prevent the serverless function
        // from terminating before the request completes.

        try {
            await sendSignupOtpEmail({
                to: targetEmail,
                otp: generatedOtp
            });

            console.info(
                `[SIGNUP] Verification email accepted for ${targetEmail}.`
            );

        } catch (emailError) {
            console.error(
                "[SIGNUP] Verification email dispatch failed:",
                emailError instanceof Error
                    ? emailError.message
                    : "Unknown email error"
            );

            return {
                success: false,
                message:
                    "Your account was created, but we couldn't send your verification email. Please try again."
            };
        }

        // F. Registration initiated successfully.

        return {
            success: true,
            message: "Registration initiated. Verification email sent."
        };

    } catch (error: unknown) {
        console.error(
            "[SIGNUP] Critical exception:",
            error instanceof Error ? error.message : "Unknown error"
        );

        return {
            success: false,
            message: "A backend transaction error occurred."
        };
    }
}
