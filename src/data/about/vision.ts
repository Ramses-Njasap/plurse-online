// src/data/about/vision.ts
// New About-page copy for the growth-platform story.
// Your existing "@/data/about/data" file (FOUNDER, TODAY, VALUES) is NOT replaced:
// Founder.tsx still uses it, and Today.tsx still takes version / release / platforms from it.
// Be honest with `status`: only mark something "live" once people can use it.

export type VisionStatus = "live" | "soon";

// ── Pillars (six, matching the homepage) ─────────────────────────────────────
export interface VisionPillar {
    id: string;
    number: string;
    label: string;
    desc: string;
    status: VisionStatus;
}

export const VISION_PILLARS: VisionPillar[] = [
    {
        id: "software", number: "01", label: "Business Software", status: "live",
        desc: "The tools businesses use every day — inventory, sales, cashflow, customer relationships and team access — built for the way African businesses actually operate. Works offline and syncs when connected.",
    },
    {
        id: "intelligence", number: "02", label: "Business Intelligence", status: "soon",
        desc: "Market insight, industry benchmarks and data-driven guidance that help owners make better decisions. Not just what happened, but what it means.",
    },
    {
        id: "masterclasses", number: "03", label: "Masterclasses", status: "soon",
        desc: "Practical lessons and real stories from operators, founders and entrepreneurs who have built businesses in real conditions — including their mistakes and the decisions that changed everything.",
    },
    {
        id: "community", number: "04", label: "Community", status: "soon",
        desc: "A network of businesses growing together — sharing knowledge, solving problems and finding opportunities across industries and borders.",
    },
    {
        id: "assessment", number: "05", label: "Business Assessment", status: "soon",
        desc: "A structured review of your business and your team, so you know where you stand, what to improve and how ready you are to grow.",
    },
    {
        id: "capital", number: "06", label: "Investment Readiness", status: "soon",
        desc: "Training and preparation for businesses that want investment: how to present your numbers, your proof and your story. Where suitable, introductions to investors and partners.",
    },
];

// ── Growth pathway ───────────────────────────────────────────────────────────
export interface VisionStep {
    id: string;
    title: string;
    status: VisionStatus;
    body: string;
}

export const VISION_PATHWAY: VisionStep[] = [
    {
        id: "record", title: "Record your business", status: "live",
        body: "Build a clear, verifiable history of your sales, stock, expenses and cashflow. Records kept in Plurse are the easiest to verify.",
    },
    {
        id: "assess", title: "Get assessed", status: "soon",
        body: "A structured review of your finances, business model, market, operations and leadership, so you see where you really stand.",
    },
    {
        id: "train", title: "Train and prepare", status: "soon",
        body: "Practical training on positioning your business with your own data: your numbers, your proof and your story.",
    },
    {
        id: "evaluate", title: "Be evaluated", status: "soon",
        body: "After training, you and your team are evaluated again, so everyone can see how far the business has come and how ready it is.",
    },
    {
        id: "opportunities", title: "Meet opportunities", status: "soon",
        body: "Where it is suitable, credible and ready businesses are introduced to investors and partners as the programme develops.",
    },
];

export const VISION_PATHWAY_NOTE =
    "Assessment and training are paid programmes. Taking part does not guarantee an introduction to investors or any funding — investors make their own decisions. We will be clear about how businesses are evaluated.";

// ── The name ─────────────────────────────────────────────────────────────────
export interface VisionNamePart {
    word: string;
    meaning: string;
    body: string;
}

export const VISION_NAME_PARTS: VisionNamePart[] = [
    {
        word: "PURSE", meaning: "Financial control",
        body: "Clear visibility of your money: what comes in, what goes out and what you keep.",
    },
    {
        word: "PULSE", meaning: "Business health and performance",
        body: "A live read on how your business is really doing, so problems show up early.",
    },
    {
        word: "PLUS", meaning: "Everything that helps you progress",
        body: "Knowledge, community, assessment and opportunities that take a business beyond where it is today.",
    },
];

// ── "Today" copy (version / release / platforms still come from data.ts) ─────
export const TODAY_COPY = {
    eyebrow: "Today",
    headline: "The software is live. The rest is on its way.",
    body: [
        "Plurse v1.0.0 is a desktop application — available on Windows, macOS and Linux — that gives any business a complete operating layer: inventory management, sales tracking, cash flow clarity, customer relationships and team access control. It works offline, syncs when connected, and is built to handle the conditions businesses actually face.",
        "Business intelligence, masterclasses, community, assessment and investment readiness are what we are building next. We will say plainly when each one is ready.",
    ],
};