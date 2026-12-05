// src/components/dashboard/my/shared/ChannelPartnerPromoBanner.tsx

"use client";

import { useState, useEffect, useRef } from "react";
import {
    checkChannelPartnerStatus,
    initiateChannelPartnerPurchaseAction,
    finalizeChannelPartnerPurchaseAction,
    failChannelPartnerPurchaseAction,
} from "@/app/actions/channel_partners";
import { useRouter } from "next/navigation";
import { PaymentModal, type PaymentModalContext } from "@/components/dashboard/my/payment/PaymentModal";

/* Single source of copy so the header bar and sidebar card always say the same thing. */
const PARTNER_COPY = {
    title: "You aren't a channel partner yet",
    subtitle: "Unlock business routing and key generation panels for just 4,000 XAF for 3 months.",
    cta: "Become a Redistributor Today!",
};

const GOLD = {
    border: "#FDE68A",
    bg: "#FFFBEB",
    bgHover: "#FEF3C7",
    text: "#92400E",
    textMuted: "#B45309",
    accent: "#D97706",
    accentHover: "#B45309",
};

const CHANNEL_PARTNER_AMOUNT = 4000;

/* Everything that makes this modal "look like" a channel-partner purchase
   instead of a key purchase lives here — the payment logic itself never changes. */
const CHANNEL_PARTNER_MODAL_CONTEXT: PaymentModalContext = {
    titles: {
        idle: "Activate channel partner",
    },
    subtitles: {
        idle: "Unlock business routing and key generation panels.",
        success: "Your channel partner access is confirmed.",
    },
    amountBanner: {
        label: "Amount due",
        badgeText: "Channel Partner",
        detailBox: {
            lines: [
                "Period: 90 days of instant core access",
                "Billing: 4,000 XAF, one-time, non-recurring",
            ],
        },
    },
    successMessage: "Unlocking your dashboard…",
};

type Notice = { kind: "error" | "info"; text: string } | null;

interface ChannelPartnerPromoBannerProps {
    /** "horizontal" for a full-width bar (header), "vertical" for a stacked card (sidebar). */
    orientation?: "horizontal" | "vertical";
}

export function ChannelPartnerPromoBanner({ orientation = "horizontal" }: ChannelPartnerPromoBannerProps) {
    const router = useRouter();
    const [isPartner, setIsPartner] = useState<boolean | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [preflightError, setPreflightError] = useState("");
    const [busy, setBusy] = useState(false);
    const [isPreparing, setIsPreparing] = useState(false);
    const [notice, setNotice] = useState<Notice>(null);

    // Refs, because the payment callbacks run later and must see the latest values
    const transactionIdRef = useRef<string | null>(null);
    const paymentStartedRef = useRef(false);

    // Ask the server for the real status (flag + active dates, straight from the DB)
    useEffect(() => {
        async function runCheck() {
            const status = await checkChannelPartnerStatus();
            setIsPartner(status);
        }
        runCheck();
    }, []);

    // Gracefully stay invisible while authentication context resolves
    if (isPartner === null || isPartner === true) return null;

    /* Activation worked: unlock everything */
    function finishActivated() {
        transactionIdRef.current = null;
        setIsPartner(true);
        setShowModal(false);
        setNotice(null);
        router.refresh(); // Tells Next.js to flush layout caches and unlock features instantly
    }

    /* Activate a paid transaction and show the real outcome */
    async function runFinalize(transactionId: string, gatewayReference?: string) {
        const result = await finalizeChannelPartnerPurchaseAction(transactionId, gatewayReference);

        if (result.success) {
            finishActivated();
            return;
        }

        // Close the modal (it already showed its success screen) and show what really happened.
        // The transaction stays Pending with the payment on record, so the next click retries
        // activation without charging the user again.
        console.error("[CHANNEL_PARTNER_FINALIZE]", result.message);
        setShowModal(false);
        setNotice({ kind: "error", text: result.message });
    }

    /* STEP 1: the user clicks. Eligibility only, nothing is created and no payment screen yet. */
    async function handleOpen() {
        if (busy) return;

        setBusy(true);
        setNotice(null);
        setPreflightError("");
        paymentStartedRef.current = false;
        transactionIdRef.current = null;

        try {
            const check = await initiateChannelPartnerPurchaseAction(true);

            if (!check.success) {
                // Never reach the payment screen when the purchase would be refused
                setNotice({ kind: "error", text: check.message });
                return;
            }

            if (check.paymentClaimed && check.transactionId) {
                // Paid earlier, activation never finished: finish it for free
                setNotice({ kind: "info", text: "We found an earlier payment. Finishing your activation…" });
                await runFinalize(check.transactionId);
                return;
            }

            setShowModal(true);

        } catch (error) {
            console.error("[CHANNEL_PARTNER_OPEN]", error);
            setNotice({ kind: "error", text: "Something went wrong. You have not been charged. Please try again." });
        } finally {
            setBusy(false);
        }
    }

    /* STEP 2: the user presses Pay. Create (or reuse) the Pending transaction BEFORE any money moves. */
    async function handleBeforePay() {
        setPreflightError("");
        setIsPreparing(true);

        try {
            const res = await initiateChannelPartnerPurchaseAction(false);

            if (!res.success) {
                setPreflightError(res.message);
                return false;
            }

            if (!res.transactionId) {
                setPreflightError("We could not start your purchase. You have not been charged. Please try again.");
                return false;
            }

            if (res.paymentClaimed) {
                setPreflightError(
                    "An earlier payment is still waiting to be activated. Close this window and click the button again to finish it without paying."
                );
                return false;
            }

            transactionIdRef.current = res.transactionId;
            return true;

        } catch (error) {
            console.error("[CHANNEL_PARTNER_BEFORE_PAY]", error);
            setPreflightError("We could not start your purchase. You have not been charged. Please try again.");
            return false;

        } finally {
            setIsPreparing(false);
        }
    }

    /* STEP 3: the payment succeeded. Activate. */
    async function handleSuccess(gatewayTransactionId: string) {
        paymentStartedRef.current = true;

        const transactionId = transactionIdRef.current;

        if (!transactionId) {
            setShowModal(false);
            setNotice({
                kind: "error",
                text: "Your payment went through but we lost the purchase reference. Please contact support before paying again.",
            });
            return;
        }

        await runFinalize(transactionId, gatewayTransactionId);
    }

    /* The modal was closed. If no payment succeeded, the Pending transaction becomes Failed. */
    function handleClose() {
        const transactionId = transactionIdRef.current;

        if (transactionId && !paymentStartedRef.current) {
            void failChannelPartnerPurchaseAction(
                transactionId,
                "Payment was cancelled or did not complete."
            );
        }

        transactionIdRef.current = null;
        setShowModal(false);
    }

    return (
        <>
            {notice && <NoticeBar notice={notice} onDismiss={() => setNotice(null)} />}

            {orientation === "horizontal" ? (
                <HorizontalPromo onOpen={handleOpen} busy={busy} />
            ) : (
                <VerticalPromo onOpen={handleOpen} busy={busy} />
            )}

            {showModal && (
                <PaymentModal
                    amount={CHANNEL_PARTNER_AMOUNT}
                    onBeforePay={handleBeforePay}
                    isPreparing={isPreparing}
                    onSuccess={handleSuccess}
                    preflightError={preflightError}
                    onClose={handleClose}
                    context={CHANNEL_PARTNER_MODAL_CONTEXT}
                />
            )}
        </>
    );
}

/* ── Status message shown above the promo ── */
function NoticeBar({ notice, onDismiss }: { notice: NonNullable<Notice>; onDismiss: () => void }) {
    const isError = notice.kind === "error";
    return (
        <div
            role="alert"
            className="mb-2 flex items-start justify-between gap-3 rounded-lg border px-3 py-2 text-[12px] leading-snug"
            style={{
                borderColor: isError ? "#FCA5A5" : GOLD.border,
                background: isError ? "#FEF2F2" : GOLD.bg,
                color: isError ? "#991B1B" : GOLD.text,
            }}
        >
            <span>{notice.text}</span>
            <button type="button" onClick={onDismiss} aria-label="Dismiss" className="shrink-0 font-semibold">
                ×
            </button>
        </div>
    );
}

/* ── Horizontal: full-width bar for the header ── */
function HorizontalPromo({ onOpen, busy }: { onOpen: () => void; busy: boolean }) {
    return (
        <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3"
            style={{ borderColor: GOLD.border, background: GOLD.bg }}
        >
            <div className="flex min-w-0 items-center gap-3">
                <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    style={{ background: GOLD.accent }}
                >
                    <SparkleIcon size={15} color="white" />
                </span>
                <p className="min-w-0 text-[13px] leading-snug" style={{ color: GOLD.text }}>
                    <span className="font-semibold">{PARTNER_COPY.title}.</span>{" "}
                    <span style={{ color: GOLD.textMuted }}>{PARTNER_COPY.subtitle}</span>
                </p>
            </div>

            <button
                type="button"
                onClick={onOpen}
                disabled={busy}
                className="h-9 shrink-0 rounded-md px-4 text-[13px] font-semibold text-white shadow-sm transition-colors disabled:opacity-60"
                style={{ background: GOLD.accent }}
                onMouseEnter={(e) => (e.currentTarget.style.background = GOLD.accentHover)}
                onMouseLeave={(e) => (e.currentTarget.style.background = GOLD.accent)}
            >
                {busy ? "Checking…" : PARTNER_COPY.cta}
            </button>
        </div>
    );
}

/* ── Vertical: stacked card for the sidebar ── */
function VerticalPromo({ onOpen, busy }: { onOpen: () => void; busy: boolean }) {
    return (
        <div
            className="rounded-lg border p-3"
            style={{ borderColor: GOLD.border, background: GOLD.bg }}
        >
            <div className="mb-1.5 flex items-center gap-2">
                <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                    style={{ background: GOLD.accent }}
                >
                    <SparkleIcon size={12} color="white" />
                </span>
                <p className="text-[12px] font-semibold leading-snug" style={{ color: GOLD.text }}>
                    {PARTNER_COPY.title}
                </p>
            </div>
            <p className="mb-2.5 text-[11px] leading-snug" style={{ color: GOLD.textMuted }}>
                {PARTNER_COPY.subtitle}
            </p>
            <button
                type="button"
                onClick={onOpen}
                disabled={busy}
                className="py-1 w-full rounded-md text-[12px] font-semibold text-white transition-colors disabled:opacity-60"
                style={{ background: GOLD.accent }}
                onMouseEnter={(e) => (e.currentTarget.style.background = GOLD.accentHover)}
                onMouseLeave={(e) => (e.currentTarget.style.background = GOLD.accent)}
            >
                {busy ? "Checking…" : PARTNER_COPY.cta}
            </button>
        </div>
    );
}

function SparkleIcon({ size = 13, color = "currentColor" }: { size?: number; color?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
            <path d="M12 2c.4 2.8 1.1 4.7 2.1 5.7S16.9 9.4 19.7 9.8c-2.8.4-4.7 1.1-5.7 2.1S12.4 14.9 12 17.7c-.4-2.8-1.1-4.7-2.1-5.7S7.1 10.2 4.3 9.8c2.8-.4 4.7-1.1 5.7-2.1S11.6 4.8 12 2z" />
        </svg>
    );
}