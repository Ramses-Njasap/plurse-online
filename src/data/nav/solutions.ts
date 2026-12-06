// src/data/nav/solutions.ts
// The Solutions menu (desktop dropdown + mobile drawer) is driven entirely by this file.
//
// Rules:
//  - Subcategories (`items`) carry the links.
//  - A category with `comingSoon: true` makes ALL its items non-clickable.
//  - An item with `comingSoon: true` is non-clickable on its own.
//  - To launch something: flip `comingSoon` to false and make sure its page exists.
//
// NOTE: the five original software pages already exist (/solutions/software/inventory, cashflow,
// sales, customers, team). Every other href below is a placeholder route. Either build the
// page or keep that item `comingSoon: true` until you do, otherwise visitors will hit a 404.

export type CategoryIconKey =
    | "software" | "knowledge" | "development"
    | "assessment" | "network" | "capital";

export interface SolutionItem {
    label: string;
    href: string;
    hint?: string;   // optional small line under the label
    comingSoon?: boolean;
}

export interface SolutionCategory {
    id: string;
    name: string;
    icon: CategoryIconKey;
    description: string;   // shown in the left panel when the category is selected
    comingSoon?: boolean;
    items: SolutionItem[];
}

// Left panel, before any category is chosen.
export const SOLUTIONS_INTRO =
    "Explore the tools, learning and support Plurse offers to help your business grow.";

// ── helpers ──────────────────────────────────────────────────────────────────
const slugify = (s: string) =>
    s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const make = (base: string, labels: string[]): SolutionItem[] =>
    labels.map(label => ({ label, href: `/solutions/software/${base}/${slugify(label)}` }));

export const isItemSoon = (category: SolutionCategory, item: SolutionItem) =>
    Boolean(category.comingSoon || item.comingSoon);

// ── data ─────────────────────────────────────────────────────────────────────
export const SOLUTION_CATEGORIES: SolutionCategory[] = [
    {
        id: "software",
        name: "Software",
        icon: "software",
        description:
            "The tools that run your business every day: inventory, cash, sales, customers, team, visibility and more.",
        items: [
            { label: "Inventory Control", href: "/solutions/software/inventory" },
            { label: "Cashflow Clarity", href: "/solutions/software/cashflow" },
            { label: "Sales Intelligence", href: "/solutions/software/sales" },
            { label: "Customer Relationship Management", href: "/solutions/software/customers" },
            { label: "Team & Access Control", href: "/solutions/software/team" },
            { label: "Business Visibility", href: "/solutions/software/visibility", hint: "Google Maps & Business Profile" },
            { label: "Advertising & Marketing Optimisation", href: "/solutions/software/marketing" },
            { label: "Business Analytics", href: "/solutions/software/analytics" },
            { label: "Multi-Branch Management", href: "/solutions/software/multi-branch", comingSoon: true },
            { label: "Business Automation", href: "/solutions/software/automation" },
        ],
    },
    {
        id: "knowledge",
        name: "Knowledge & Education",
        icon: "knowledge",
        comingSoon: true,
        description:
            "Learn from entrepreneurs who have built real businesses: interviews, masterclasses, training and practical guides.",
        items: make("knowledge", [
            "Entrepreneur Interviews",
            "Business Masterclasses",
            "Business Training",
            "Workshops & Seminars",
            "Business Guides & Resources",
            "Industry Insights",
            "Founder Experiences & Case Studies",
        ]),
    },
    {
        id: "development",
        name: "Business Development",
        icon: "development",
        comingSoon: true,
        description:
            "Strategy, planning and hands-on support to help your business grow and expand.",
        items: make("development", [
            "Business Strategy",
            "Business Planning",
            "Business Advisory",
            "Marketing Strategy",
            "Brand Positioning",
            "Customer Acquisition",
            "Sales Growth",
            "Operational Improvement",
            "Business Expansion Support",
        ]),
    },
    {
        id: "assessment",
        name: "Assessment & Readiness",
        icon: "assessment",
        comingSoon: true,
        description:
            "Know where your business and your team stand, and get ready for the next stage, including investment.",
        items: make("assessment", [
            "Business Health Assessment",
            "Business Performance Assessment",
            "Founder & Team Assessment",
            "Investment Readiness Assessment",
            "Business Evaluation",
            "Pitch Preparation",
            "Financial Documentation & Reporting",
        ]),
    },
    {
        id: "network",
        name: "Opportunities & Networking",
        icon: "network",
        comingSoon: true,
        description:
            "Partners, mentors, experts and a community of entrepreneurs to grow alongside.",
        items: make("network", [
            "Channel Partners / Redistributors",
            "Business Partners",
            "Mentors",
            "Industry Experts",
            "Business Collaborations",
            "Entrepreneur Community",
            "Networking Events",
            "Customer & Supplier Connections",
        ]),
    },
    {
        id: "capital",
        name: "Capital & Funding",
        icon: "capital",
        comingSoon: true,
        description:
            "Connections to investors, financing and funding opportunities for businesses that are ready.",
        items: make("capital", [
            "Investor Connections",
            "Angel Investors",
            "Venture Capital",
            "Debt Financing",
            "Grants & Funding Opportunities",
            "Investment Opportunities",
        ]),
    },
];