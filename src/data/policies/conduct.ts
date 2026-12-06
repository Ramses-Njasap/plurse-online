// src/data/policies/conduct.ts
// Acceptable Use, Intellectual Property, Disclaimers, Service & Support, Complaints, Suspension.

import type { Policy } from "./types";
import { clause as c, p, ul } from "./helpers";

export const conductPolicies: Policy[] = [
    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "acceptable-use",
        title: "Acceptable Use Policy",
        summary:
            "What is not allowed on Plurse, such as fraud, unauthorised access, false claims or misusing personal data.",
        audience: "Everyone",
        group: "everyone",
        status: "active",
        intro: "This policy applies to all users of the Plurse website, platform, software, accounts and partner programme.",
        related: ["terms-of-use", "suspension-and-termination", "channel-partner-agreement"],
        clauses: [
            c("Prohibited conduct", [
                p("You must not:"),
                ul(
                    "access or attempt to access accounts, devices, systems or data without authorisation",
                    "get around authentication, Access Key, subscription, licence or role restrictions",
                    "introduce malware, malicious code, harmful scripts or security vulnerabilities",
                    "reverse engineer, decompile, copy or exploit Plurse software, except where applicable law expressly permits",
                    "submit false identity, business, manager, payment or transaction information",
                    "sell or distribute invalid, duplicated, stolen, already-activated or unauthorised Access Keys",
                    "misuse customer, employee, manager or partner personal data",
                    "scrape, harvest or export platform data without permission",
                    "impersonate Plurse, a business owner, a manager, another partner or a public authority",
                    "make deceptive claims about profits, investment returns, funding, guaranteed sales or Plurse endorsements",
                    "use Plurse to facilitate fraud, money laundering, unlawful discrimination, harassment or other illegal conduct",
                    "interfere with platform availability, security, integrity or other users' ability to use the services",
                ),
            ]),
            c("User content",
                "You remain responsible for the content and information you submit. You must have the rights and authority needed to submit it, and must not submit unlawful, misleading, defamatory, infringing or confidential information without permission."),
            c("Enforcement",
                "Plurse may investigate suspected violations and take proportionate action, including content removal, access restriction, suspension, termination, reversal of unauthorised transactions or referral to competent authorities where legally required."),
            c("Reporting",
                "Report suspected misuse or security incidents to {{securityEmail}}. Please do not publicly disclose exploitable security details before giving Plurse a reasonable opportunity to investigate."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "intellectual-property",
        title: "Intellectual Property Policy",
        summary: "Who owns what: Plurse's software and brand, and the content you submit.",
        audience: "Everyone",
        group: "everyone",
        status: "active",
        related: ["software-licence", "terms-of-use"],
        clauses: [
            c("Plurse intellectual property",
                "Plurse and its licensors retain all rights in the Plurse name, logo, software, source code, user interface, documentation, website design, product architecture, materials, service marks and other proprietary content, subject to third-party rights."),
            c("Limited permission",
                "You may access and use Plurse materials only as necessary for the permitted use of the relevant service. You may not copy, modify, distribute, publish, sell, sublicense or commercially exploit Plurse intellectual property without written permission."),
            c("Your materials",
                "You keep your rights in the business information, product information, images, text and other content you submit, subject to the rights Plurse needs to host, process, display or otherwise use that material to provide the service you requested. You confirm that you have authority to submit it."),
            c("Feedback",
                "You may give suggestions or feedback. Plurse may use general feedback to improve its services without compensation, provided it does not unlawfully disclose your confidential information or personal data."),
            c("Third-party rights",
                "Third-party software, fonts, libraries, maps, images or services may be subject to separate licence terms. Those terms continue to apply."),
            c("Reporting infringement",
                "A rights holder who believes content on Plurse infringes their rights may contact {{ipEmail}} with identification of the protected work, the disputed material, evidence of authority and contact details. Plurse may remove or restrict disputed material while it reviews a credible claim."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "disclaimers",
        title: "Disclaimers and Business Information Notice",
        summary:
            "What Plurse's reports and tools can and cannot promise: they inform decisions but do not guarantee results, and they are not professional advice.",
        audience: "Everyone",
        group: "everyone",
        status: "active",
        related: ["terms-of-use", "opportunities-and-growth"],
        clauses: [
            c("Business management support",
                "Plurse provides software and related business-support tools intended to help businesses organise operations, understand activity and make more informed decisions. Plurse does not operate your business and does not replace the owner's judgement, accounting responsibilities or professional advisers."),
            c("No guaranteed financial outcome",
                "Reports, dashboards, insights, recommendations, margin indicators, sales summaries and other analytical outputs are informational tools. They do not guarantee profit, revenue growth, loss prevention, customer retention or business success."),
            c("Data you enter",
                "The usefulness of reports depends on the completeness and accuracy of the information entered by the business. You are responsible for checking data, stock counts, prices, costs, debts, expenses and financial records."),
            c("Accounting, tax and legal advice",
                "Unless a specific service is expressly described as professional advice provided by a qualified practitioner, Plurse does not provide legal, tax, audit, accounting, investment or regulated financial advice. Get advice from qualified professionals for decisions that need it."),
            c("Customer and employee decisions",
                "Customer risk indicators, suspicion flags, debt tracking and employee-related records are administrative aids, not proof of misconduct, fraud, theft or creditworthiness. Verify the facts, avoid unfair treatment and comply with applicable privacy, employment and consumer laws."),
            c("Visibility and advertising",
                "Any business visibility, map listing, advertising optimisation or promotional feature, if offered, depends on third-party platforms, information you supply, audience behaviour, budgets and other factors. Plurse does not guarantee ranking, reach, clicks, leads or sales.",
                "Extend this to cover automated publishing of posts and ads to third-party platforms (Facebook, Instagram, the web)."),
            c("Third-party information",
                "Information about external opportunities, providers, market conditions or third-party services may change and may be incomplete. Verify important information yourself before acting on it."),
            c("Limits of this notice",
                "Nothing in this notice excludes or limits liability where that is prohibited by applicable law, including mandatory consumer protections."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "service-and-support",
        title: "Service Availability, Maintenance and Support Policy",
        summary:
            "How Plurse approaches availability, maintenance, support and backups, for both the offline desktop app and online services. This is not a guaranteed service-level agreement.",
        audience: "Everyone",
        group: "everyone",
        status: "active",
        related: ["software-licence", "suspension-and-termination", "disclaimers"],
        clauses: [
            c("Offline and online components",
                "The standalone desktop inventory application is designed to support offline, single-location operation. Online features, including branch synchronisation or other cloud-connected services, depend on internet access and third-party infrastructure."),
            c("Availability",
                "Plurse uses reasonable efforts to keep online services available but does not promise uninterrupted or error-free operation unless a separate written service-level agreement says otherwise. Availability may be affected by maintenance, connectivity, power, device failures, third-party providers, security incidents or events beyond reasonable control."),
            c("Maintenance",
                "Plurse may carry out planned or emergency maintenance, updates and security work. Where practicable, planned maintenance will be announced in advance. Emergency work may take place without notice where necessary to protect systems or users."),
            c("Support",
                "The standalone desktop lifetime licence includes support and updates. Support channels, operating hours and response targets are published at {{supportUrl}} ({{supportHours}}). Premium or online support may be subject to separate fees."),
            c("Local data and backups",
                "Because current desktop operational records are stored locally, the business user is responsible for regular backups, device security, storage capacity and protection against theft, damage, corruption or loss. Local records are not automatically backed up to Plurse.",
                "Publish an approved backup and restore guide, and state the supported operating systems."),
            c("Third-party outages",
                "Plurse is not responsible for outages caused by a mobile network, internet provider, payment provider, hosting provider, operating system, device manufacturer or other third party, except to the extent applicable law makes Plurse responsible."),
            c("Changes and end of service",
                "If Plurse plans to discontinue a material paid service, it will give notice where reasonably practicable and handle affected users in accordance with the applicable agreement and mandatory law. Any migration or export arrangements will be described before the service is withdrawn."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "complaints-and-disputes",
        title: "Complaints, Disputes and Governing Law",
        summary: "How to raise a complaint, how Plurse handles it, and which law governs.",
        audience: "Everyone",
        group: "everyone",
        status: "active",
        related: ["terms-of-use", "business-registration", "suspension-and-termination"],
        clauses: [
            c("First contact",
                "Please send complaints first to {{complaintsEmail}}. Include your account email, the relevant business or transaction reference, a clear description of the issue and the resolution you are seeking. Plurse will acknowledge and review complaints within a reasonable period."),
            c("How complaints are handled",
                "Plurse may ask for supporting information, investigate account or transaction records, consult relevant service providers and propose a resolution.",
                "Add acknowledgement and resolution targets once support capacity is defined."),
            c("Partner and business disputes",
                "Disputes about commission attribution, business management permissions, redistributor removal or account authority should be submitted with the relevant records. Plurse may preserve records and temporarily restrict disputed changes to protect the business while the issue is reviewed. Plurse does not decide legal ownership disputes."),
            c("Informal resolution",
                "The parties should try in good faith to resolve disputes through direct discussion or a mutually agreed mediation process before starting court proceedings, where appropriate and legally permitted. This does not prevent anyone from seeking urgent legal relief or exercising mandatory consumer rights."),
            c("Governing law",
                "These policies and agreements are governed by the laws of Cameroon, without excluding mandatory protections that apply under another jurisdiction. The competent court venue is {{courtVenue}}."),
            c("No forced arbitration",
                "Nothing in this policy imposes mandatory arbitration or removes a consumer's right to approach a competent court or authority where the law protects that right."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "suspension-and-termination",
        title: "Account Suspension, Termination and Data Continuity",
        summary:
            "When an account, licence or feature can be restricted or ended, and what happens to your data and business records.",
        audience: "Everyone",
        group: "everyone",
        status: "active",
        related: ["terms-of-use", "software-licence", "channel-partner-agreement", "complaints-and-disputes"],
        clauses: [
            c("Grounds",
                "Plurse may restrict, suspend or terminate an account, licence, partner privilege or feature where reasonably necessary because of material breach, fraud, non-payment, unlawful activity, security threats, misuse of personal data, unauthorised Access Key distribution, impersonation, a court order or a legal obligation."),
            c("Notice and review",
                "Where practicable, Plurse will tell you the reason and give you an opportunity to correct or challenge the issue. Immediate restriction may be necessary to prevent harm, protect security or comply with law. You can ask for a review by contacting {{appealsEmail}}."),
            c("Proportionate action",
                "Plurse will restrict only the affected account, function or access where reasonably possible, rather than unnecessarily disabling unrelated services or records."),
            c("Channel Partner expiry or revocation",
                "Expiry or revocation ends Channel Partner privileges. It does not automatically delete the partner's account, transfer business ownership, erase business records or end a separate manager account. Plurse takes over the online management functions that need an active partner, as described in the Channel Partner Agreement."),
            c("Independent redistributor removal",
                "When a business removes a Channel Partner as redistributor, the partner's relationship with that business ends and Plurse takes over the relevant online management functions. Ownership and the manager account are not affected by that removal alone."),
            c("Access Keys",
                "A Channel Partner cannot revoke an Access Key after activation. Only Plurse may take action concerning an activated licence, under the Software Licence, the applicable licence terms and mandatory law."),
            c("Local desktop records",
                "Suspending or terminating an online account does not itself delete records stored locally on your computer. The business remains responsible for local backups and the lawful handling of those records. Plurse will explain any effect on local application access before taking an action that could affect a paid licence."),
            c("Data export and deletion",
                "Where technically available and legally appropriate, you may request export or deletion of personal data that Plurse holds. Local desktop records must be exported or deleted by you using the available application or device tools, unless Plurse provides a specific migration service. Legal retention duties and the rights of other individuals may limit deletion."),
            c("What continues after termination",
                "Terms about intellectual property, confidentiality, accrued payment obligations, earned commissions, lawful record retention, dispute resolution, and any provision that by its nature should continue, survive termination."),
        ],
    },
];