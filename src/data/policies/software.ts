// src/data/policies/software.ts
// Software Licence (EULA), Payments / Refunds / Cancellation, Subscriptions.

import type { Policy } from "./types";
import { clause as c } from "./helpers";

export const softwarePolicies: Policy[] = [
    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "software-licence",
        title: "Software Licence and End-User Licence Agreement",
        summary:
            "The licence to use Plurse software: what you can do, what you cannot, and how Access Keys work.",
        audience: "Software users",
        group: "software",
        status: "active",
        intro:
            "This agreement governs the licensed use of the Plurse desktop software and any software access granted through an Access Key. The exact product, duration and feature set are shown to you before you buy.",
        related: ["payments-and-refunds", "service-and-support", "suspension-and-termination", "intellectual-property"],
        clauses: [
            c("A licence, not a sale",
                "Plurse does not sell ownership of its software. Plurse grants you a limited, non-exclusive, non-transferable licence to use the software during the applicable licence term. The licence may be revoked only in accordance with this agreement and applicable law. All software, source code, design, documentation, branding and related intellectual property remain with Plurse or its licensors."),
            c("Access Keys",
                "An Access Key is a credential or licence token that enables the usage rights of the product and plan you purchased. It is not a transfer of ownership of the software. A key may be subject to activation, device, account, location, feature or term limits shown at purchase."),
            c("Standalone desktop licence",
                "The standalone desktop licence is a lifetime licence for one computer, including software updates and support, but excluding premium or online services. “Lifetime” means the supported life of the relevant software product. It does not imply perpetual cloud hosting, perpetual access to third-party services, or compatibility with every future operating system.",
                "Confirm the final product description and supported operating systems. The site also says “Free to get started”; make sure the free offer and the paid lifetime licence are described consistently."),
            c("Other Access Key products",
                "Access Keys distributed through Plurse or Channel Partners may carry a separate duration and feature set. You will be shown the exact term, included features, device or business limits and any renewal requirement before you pay. The Channel Partner subscription is separate from a customer's software Access Key."),
            c("Permitted use",
                "You may install and use the software within the limits of the licence you purchased. Unless expressly permitted, you must not copy, resell, sublicense, rent, lease, distribute, reverse engineer, decompile, modify, bypass licence controls, remove proprietary notices, or use the software to build a competing product."),
            c("One-computer limit",
                "Where the product you purchased is the standalone desktop lifetime licence, it is limited to one computer. Moving the licence to another computer, replacing a device or recovering from device failure follows the transfer process: {{transferProcess}}."),
            c("Offline operation and local records",
                "The desktop software is designed to support offline, single-location business operations. Operational records are stored locally on your device. You are responsible for device security and for keeping appropriate backups. Unless you purchase and enable a separate cloud or synchronisation feature, Plurse does not promise to host or recover your local database."),
            c("Updates and support",
                "The standalone desktop lifetime licence includes updates and support. The scope, channels and response hours for support are described in the Service Availability, Maintenance and Support Policy. Updates may be required for security, compatibility or service continuity. Premium and online services are excluded unless purchased separately."),
            c("Restrictions on data and access",
                "You must not use the software to unlawfully collect, disclose or process personal data, access another business's records, or interfere with the security of the software or connected services."),
            c("Suspension and termination",
                "Plurse may suspend a licence for fraud, unauthorised distribution, material breach, security threats or non-payment where applicable. Suspension will not be used to take ownership of your business or unrelated local records. Before a restriction takes effect where practicable, Plurse will explain how it affects access to the software, any paid term and your local data.",
                "Counsel should review the effect of suspension on local access, paid terms and data."),
            c("No transfer of intellectual property",
                "Except for the limited usage rights expressly granted, no rights are transferred. Plurse may use feedback to improve its products, provided that doing so does not unlawfully disclose confidential information or personal data."),
            c("Licence term and changes",
                "The exact licence duration and product limits appear in the offer and your purchase confirmation. A later change to a future product offering does not retroactively shorten or rewrite a licence you have already purchased."),
            c("Mandatory rights",
                "Nothing in this agreement removes consumer rights, statutory warranties or remedies that cannot lawfully be excluded."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "payments-and-refunds",
        title: "Pricing, Payments, Refunds and Cancellation Policy",
        summary:
            "Prices in XAF, accepted payment methods, receipts, refunds, failed payments and cancellations.",
        audience: "Customers and partners",
        group: "software",
        status: "active",
        intro:
            "This policy covers Plurse charges, payment methods, purchase confirmations, refunds and cancellations.",
        related: ["subscriptions", "software-licence", "channel-partner-agreement", "commissions"],
        clauses: [
            c("Currency and displayed prices",
                "Plurse currently prices and collects payments in XAF (Central African CFA franc). If another currency is ever used, it will be clearly disclosed before the transaction, together with the amount payable and any conversion or provider fee."),
            c("Current payment methods",
                "The Channel Partner subscription registration uses a mobile-money number from which the XAF 4,500 subscription fee is collected, subject to sufficient funds and successful payment processing. Supported mobile-money providers: {{mobileMoneyProviders}}. Card payment is not currently available. Other products may use payment methods shown at checkout."),
            c("Payment authorisation",
                "A payment counts as successful only when the payment provider confirms the transaction and Plurse records the confirmation. A pending, failed, reversed or unconfirmed transaction does not by itself create an active subscription or licence."),
            c("Fees and taxes",
                "The price shown before purchase states whether applicable taxes or mandatory charges are included. Any payment-provider charge passed on to you is disclosed before payment."),
            c("Receipts and transaction records",
                "Plurse provides or makes available a transaction confirmation or receipt with the information that applicable law requires. Keep the payment-provider transaction reference, and contact {{billingEmail}} if a payment is not reflected."),
            c("Refund principles",
                "Plurse's intended position is that completed software and Access Key purchases are generally non-refundable once the licence or key has been issued or activated, and that Channel Partner subscription fees are generally non-refundable once the subscription service has started. This is subject to mandatory statutory rights, including any applicable right of withdrawal, remedies for non-conforming or undelivered services, duplicate payments, payment errors, fraud, and any other rights that cannot be waived. No blanket no-refund clause overrides those rights."),
            c("Statutory withdrawal and consumer rights",
                "Where applicable law gives you a right of withdrawal or another remedy, this policy does not remove it. Where the law requires it, checkout will ask you to expressly request or acknowledge immediate performance before it begins.",
                "Counsel must decide how withdrawal periods and exceptions apply to each product (immediately accessible digital content, software licences, business-to-business purchases, services that begin during a withdrawal period). Do not state that every digital purchase is automatically exempt."),
            c("Requesting a refund",
                "Contact {{billingEmail}} with your account email, purchase date, amount, payment reference and the reason. Plurse may ask for reasonable information to verify the transaction. Approved refunds are returned through the original payment method where practicable, or another lawful method agreed with you."),
            c("Refund timing",
                "Plurse will tell you its decision and the expected processing time: {{refundTarget}}. Payment-provider processing times may be outside Plurse's control."),
            c("Failed, duplicate or reversed payments",
                "If a payment is debited but Plurse does not receive confirmation, please first provide the transaction reference. Plurse will investigate with the payment provider. Duplicate payments and confirmed erroneous debits are reviewed for reversal or refund. A chargeback or reversal may lead to a temporary restriction of the associated paid feature while the transaction is investigated."),
            c("Cancellations",
                "You may request cancellation of a recurring or renewable service using the method stated at purchase or by contacting {{billingEmail}}. The effect of cancellation on an already-paid fixed term is stated in the relevant subscription offer. Cancellation does not automatically create a refund unless the law or the offer provides one."),
            c("Channel Partner fee",
                "The Channel Partner subscription fee is XAF 4,500 for the subscription period shown and accepted at purchase ({{subscriptionPeriod}}). This fee is separate from Access Key sales revenue and commissions."),
            c("No misleading price claims",
                "Any discount, promotion, minimum price, commission share or other price-related claim is accurate, clearly qualified and shown with its conditions."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "subscriptions",
        title: "Subscription, Renewal and Access Policy",
        summary:
            "How the Channel Partner subscription works: start, expiry, renewal, and what happens to partner privileges when it ends.",
        audience: "Channel Partners",
        group: "software",
        status: "active",
        intro:
            "This policy distinguishes a Channel Partner subscription from software licences and from any separate online or premium service subscription.",
        related: ["channel-partner-agreement", "payments-and-refunds", "commissions"],
        clauses: [
            c("Separate products",
                "The Channel Partner subscription is a programme-access fee. It is not the same as a business software Access Key, a desktop lifetime licence, or an optional online or premium service. Each product is described and priced separately."),
            c("Channel Partner subscription fee",
                "The fee is XAF 4,500 for the subscription period stated at checkout: {{subscriptionPeriod}}.",
                "Internal planning has considered a period between eight months and one year; no final term has been selected. Do not publish a duration until it is chosen."),
            c("Start and expiry",
                "The subscription begins when payment is confirmed and the partner account is activated, unless the purchase confirmation says otherwise. The confirmation shows the start date, end date and renewal conditions. Partner privileges end or become inactive when the subscription expires, subject to the business-continuity rules in the Channel Partner Agreement."),
            c("Renewal",
                "Renewal terms, notice, payment date and any grace period are shown before purchase. If renewal is not automatic, the partner must renew actively. If automatic renewal is introduced, Plurse will disclose it clearly and provide a practical way to cancel before charging."),
            c("Changes to duration or price",
                "Changes to future subscription offers may be made with advance notice. They do not retroactively shorten or alter a subscription term you have already paid for. Any renewal is a new purchase, subject to the renewal terms shown before payment."),
            c("Expiry and partner privileges",
                "On expiry or revocation, Channel Partner-specific privileges stop. This does not automatically delete the partner's account, erase business records, transfer business ownership, or invalidate a manager's separate account."),
            c("Reinstatement",
                "If a former partner renews, Plurse may restore eligible partner privileges and associations, subject to the business's current relationship choices, applicable restrictions and any reassignment in the meantime. Restoration is not guaranteed where the business has independently removed the partner or another lawful restriction applies."),
            c("Online services",
                "Online branch synchronisation, shared business insights and other premium or online services are separate from the offline standalone desktop licence unless the product offer expressly includes them. Their subscription duration, data processing and cancellation terms are shown separately."),
        ],
    },
];