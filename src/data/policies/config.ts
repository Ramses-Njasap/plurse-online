// src/data/policies/config.ts
// The one file to edit when the legal facts are decided.
//
//  - Fill in LEGAL_VALUES as decisions are made. Anything left "" shows as a highlighted
//    [field] on the page while LEGAL_STATUS is "draft".
//  - When every value is filled in AND a Cameroonian lawyer has reviewed the policies
//    (including French versions), change LEGAL_STATUS to "published". Draft banners and
//    internal draft notes disappear, search engines may index the pages, and the build
//    FAILS if any value is still empty, so nothing half-finished can go live.

export type LegalStatus = "draft" | "published";
export const LEGAL_STATUS: LegalStatus = "draft";

export const POLICY_VERSION = "0.1";
export const LAST_UPDATED = "6 December 2026";

export type TokenKey =
    | "operatorName" | "operatorAddress"
    | "supportEmail" | "privacyEmail" | "billingEmail" | "securityEmail"
    | "complaintsEmail" | "appealsEmail" | "ipEmail"
    | "supportUrl" | "supportHours"
    | "effectiveDate"
    | "subscriptionPeriod" | "transferProcess" | "mobileMoneyProviders" | "refundTarget"
    | "commissionBasis" | "payoutFrequency" | "minPayout" | "payoutMethod" | "payoutFees" | "disputeWindow"
    | "hostingLocations" | "retentionPeriods" | "courtVenue";

export const TOKEN_LABELS: Record<TokenKey, string> = {
    operatorName: "Legal name of the operator",
    operatorAddress: "Registered or physical address",
    supportEmail: "Support email",
    privacyEmail: "Privacy email",
    billingEmail: "Billing email",
    securityEmail: "Security / compliance email",
    complaintsEmail: "Complaints email",
    appealsEmail: "Appeals email",
    ipEmail: "IP / legal email",
    supportUrl: "Support page or email",
    supportHours: "Support hours and response targets",
    effectiveDate: "Effective date",
    subscriptionPeriod: "Subscription period",
    transferProcess: "Device transfer process",
    mobileMoneyProviders: "Mobile-money providers",
    refundTarget: "Refund processing time",
    commissionBasis: "Commission calculation basis",
    payoutFrequency: "Payout frequency",
    minPayout: "Minimum payout",
    payoutMethod: "Payout method",
    payoutFees: "Payout charges and taxes",
    disputeWindow: "Statement dispute period",
    hostingLocations: "Hosting and provider locations",
    retentionPeriods: "Retention periods",
    courtVenue: "Court venue",
};

// ── Fill these in as decisions are made ──────────────────────────────────────
export const LEGAL_VALUES: Record<TokenKey, string> = {
    operatorName: "",
    operatorAddress: "",
    supportEmail: "",
    privacyEmail: "",
    billingEmail: "",
    securityEmail: "",
    complaintsEmail: "",
    appealsEmail: "",
    ipEmail: "",
    supportUrl: "",
    supportHours: "",
    effectiveDate: "",
    subscriptionPeriod: "",
    transferProcess: "",
    mobileMoneyProviders: "",
    refundTarget: "",
    commissionBasis: "",
    payoutFrequency: "",
    minPayout: "",
    payoutMethod: "",
    payoutFees: "",
    disputeWindow: "",
    hostingLocations: "",
    retentionPeriods: "",
    courtVenue: "",
};