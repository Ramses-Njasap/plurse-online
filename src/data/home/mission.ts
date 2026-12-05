// All short copy for the homepage mission sections lives here.
// Keep every line glanceable: detail belongs on the dedicated pages.
// Be honest with `status`: only mark something "available" once people can use it.

export type Status = "available" | "soon";

// ── What we do ───────────────────────────────────────────────────────────────
export type PillarIcon =
    | "software" | "intelligence" | "masterclasses"
    | "community" | "assessment" | "capital";

export interface Pillar {
    id: string;
    title: string;
    status: Status;
    icon: PillarIcon;
    body: string;
}

// The tagline as a flow.
export const CHAIN = [
    "Every transaction",
    "Clear records",
    "Better decisions",
    "Bigger opportunities",
];

export const PILLARS: Pillar[] = [
    { id: "software", title: "Business software", status: "available", icon: "software", body: "Run stock, sales, cash and team in one place." },
    { id: "intelligence", title: "Business intelligence", status: "soon", icon: "intelligence", body: "See what is selling and where to focus." },
    { id: "masterclasses", title: "Masterclasses", status: "soon", icon: "masterclasses", body: "Learn from entrepreneurs who have done it." },
    { id: "community", title: "Community", status: "soon", icon: "community", body: "Connect with other business owners." },
    { id: "assessment", title: "Business assessment", status: "soon", icon: "assessment", body: "Know exactly where your business stands." },
    { id: "capital", title: "Investment readiness", status: "soon", icon: "capital", body: "Get prepared to meet investors." },
];

// ── Growth pathway (a real sequence, so numbered) ────────────────────────────
export interface PathwayStep {
    id: string;
    title: string;
    status: Status;
    body: string;
}

export const PATHWAY: PathwayStep[] = [
    { id: "record", title: "Record", status: "available", body: "Track every transaction." },
    { id: "assess", title: "Assess", status: "soon", body: "Know where you stand." },
    { id: "train", title: "Train", status: "soon", body: "Prepare your numbers and story." },
    { id: "evaluate", title: "Evaluate", status: "soon", body: "Measure your progress." },
    { id: "opportunities", title: "Opportunities", status: "soon", body: "Meet investors and partners." },
];

// ── Who it's for ─────────────────────────────────────────────────────────────
export type AudienceIcon = "product" | "service" | "founder" | "investor";

export interface Audience {
    id: string;
    title: string;
    icon: AudienceIcon;
    body: string;
    cta?: { label: string; href: string };
}

export const AUDIENCES: Audience[] = [
    { id: "product", title: "Product businesses", icon: "product", body: "Shops, wholesalers, pharmacies and manufacturers." },
    { id: "service", title: "Service businesses", icon: "service", body: "Clinics, consultants, agencies and firms." },
    { id: "founder", title: "Founders", icon: "founder", body: "Starting out, or planning to." },
    { id: "investor", title: "Investors and partners", icon: "investor", body: "Back or work with growing businesses.", cta: { label: "Talk to us", href: "/contact" } },
];

// ── The name ─────────────────────────────────────────────────────────────────
export interface NamePart {
    word: string;
    meaning: string;
}

export const NAME_PARTS: NamePart[] = [
    { word: "PURSE", meaning: "Financial control" },
    { word: "PULSE", meaning: "Business health" },
    { word: "PLUS", meaning: "Room to grow" },
];