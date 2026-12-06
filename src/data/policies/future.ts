// src/data/policies/future.ts
// Policies that take effect only when the related service launches.
// Each one is listed on the hub as "Not yet in force".

import type { Policy } from "./types";
import { clause as c } from "./helpers";

export const futurePolicies: Policy[] = [
    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "community-and-learning",
        title: "Community, Learning and Masterclass Terms",
        summary:
            "Participation, conduct, materials and refunds for Plurse communities, training and masterclasses.",
        audience: "Learners and community members",
        group: "future",
        status: "future",
        futureNote: "Plurse opens a community, training, learning or masterclass service",
        related: ["privacy", "acceptable-use", "intellectual-property", "payments-and-refunds"],
        clauses: [
            c("Participation",
                "Participation may require registration, payment or acceptance of event-specific terms. The event page states the organiser, instructor, subject, format, date, duration, price, access requirements and cancellation conditions."),
            c("Educational nature",
                "Training and masterclasses provide educational information. They are not a guarantee of employment, certification, business success, revenue, funding or professional qualification unless a specific written offer expressly says so."),
            c("Participant conduct",
                "Participants must behave respectfully and must not harass others, disrupt sessions, share private participant information, record sessions without permission, or distribute paid course materials without authorisation."),
            c("Materials and recordings",
                "Unless an event notice says otherwise, course materials and recordings remain the intellectual property of Plurse, the instructor or the relevant rights holder. Participants receive only a limited personal-use licence. Recording, redistribution or resale is prohibited without written permission."),
            c("Cancellation and refunds",
                "The event-specific offer states the cancellation, rescheduling, attendance and refund rules. Those rules remain subject to mandatory consumer rights."),
            c("Privacy",
                "Participant information, questions, attendance and any recording are processed under the Privacy and Data Protection Policy and any event-specific notice."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "opportunities-and-growth",
        title: "Business Opportunities and Growth Programmes Terms",
        summary:
            "How assessment, validation, referral, funding-access and other growth programmes work, and what they do and do not promise.",
        audience: "Businesses and founders",
        group: "future",
        status: "future",
        futureNote: "Plurse offers a business opportunity, assessment or validation, referral, funding-access or growth programme",
        related: ["disclaimers", "acceptable-use", "payments-and-refunds"],
        draftNote:
            "Before this goes live, ask counsel whether introducing businesses to investors, or charging for assessment that leads to introductions, is regulated in the countries where Plurse operates. Publish the evaluation criteria and any fees or conflicts of interest alongside the programme.",
        clauses: [
            c("Nature of opportunities",
                "Plurse may from time to time publish business opportunities, assessment or validation programmes, referrals, partner introductions, access-to-capital information or other growth initiatives. Each opportunity has its own eligibility, process, costs, deadlines and conditions."),
            c("No funding guarantee",
                "Plurse does not guarantee that a business will receive a loan, grant, investment, customer contract, partnership, approval or other opportunity. Final decisions belong to the relevant funder, investor, institution, customer or third party."),
            c("Assessment and validation",
                "Any assessment or validation provided by Plurse is limited to its stated methodology and the information available at the time. It is not a guarantee of business viability, solvency, profitability, regulatory compliance or investment readiness."),
            c("Accuracy of submissions",
                "Applicants must provide accurate and complete information and must not falsify financial, operational, ownership or identity information. Plurse may reject or withdraw an application where information is misleading or incomplete."),
            c("Third-party relationships",
                "A referral or introduction does not make Plurse the agent, guarantor or decision-maker of the third party. Any separate agreement with a funder, investor or service provider is between that third party and the applicant unless expressly stated otherwise."),
            c("Fees and conflicts of interest",
                "Any programme fee, success fee, referral compensation or potential conflict of interest is disclosed before you take part. Plurse does not imply that payment guarantees selection or funding."),
        ],
    },

    // ───────────────────────────────────────────────────────────────────────────
    {
        slug: "advertising-and-automation",
        title: "Advertising and Automation Services Terms",
        summary:
            "The terms for Plurse's paid advertising and automated publishing services. These will be published before the services launch.",
        audience: "Businesses",
        group: "future",
        status: "future",
        futureNote: "Plurse's advertising and automation services are made available",
        related: ["disclaimers", "payments-and-refunds", "privacy"],
        draftNote:
            "GAP IN THE SOURCE DOCUMENT. The working draft has no terms for the advertising and automation services, yet the public Marketing and Automation pages describe them. Do not offer or sell these services until this policy is written. Topics to cover: what is provided; the paid subscription and refunds; who pays ad spend (the platform directly, or Plurse); authority to post and run ads on the customer's Facebook or other pages, and how to revoke it; licence to use product photos and text in ads; whether the customer approves each ad before it is published; compliance with each platform's advertising rules and with Cameroonian advertising law (Law No. 2006/018); prohibited products; no guaranteed results; data shared with platforms; suspension and termination.",
        clauses: [
            c("Status",
                "Plurse's advertising and automation services are paid services that create and publish online advertising and posts for your products on third-party platforms. The terms for these services will be published here before the services are made available."),
        ],
    },
];