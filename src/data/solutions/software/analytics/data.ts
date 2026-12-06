// src/data/solution-pages/analytics.ts
import type { SolutionContent } from "../types";

export const analytics: SolutionContent = {
    slug: "analytics",
    name: "Business Analytics",
    status: "live",
    meta: {
        title: "Business Analytics",
        description:
            "Turn your sales, stock and expense records into clear trends and summaries you can act on. Business analytics from Plurse.",
    },

    hero: {
        headline: ["Your numbers,"],
        accent: "finally making sense.",
        body:
            "Plurse turns the sales, stock and expenses you record every day into clear charts, trends and summaries, so you can see how your business is really performing and decide what to do next.",
        visual: "analytics.dashboard",
        badge: { title: "Built from your records", text: "No spreadsheets to maintain" },
        highlights: [
            { icon: "shield", label: "Built from your own records" },
            { icon: "clock", label: "Daily, weekly and monthly views" },
            { icon: "eye", label: "Clear enough to act on" },
        ],
    },

    overview: {
        eyebrow: "How it works",
        title: "From daily records",
        accent: "to clear decisions.",
        description:
            "Analytics in Plurse is built on the records you already keep, so there is nothing extra to set up.",
        steps: [
            { title: "Record as you work", body: "Every sale, purchase and expense you record becomes data Plurse can learn from." },
            { title: "See the pattern", body: "Trends, best sellers and slow movers appear on their own, without building a single report." },
            { title: "Decide with confidence", body: "Use clear summaries to reorder, set prices and plan the weeks ahead." },
        ],
    },

    features: [
        {
            eyebrow: "Trends over time",
            title: "See how your business",
            accent: "is moving.",
            body:
                "Totals only tell you where you ended up. Trends show where you are heading. Compare any two periods and see whether sales, costs and profit are climbing, flat or slipping.",
            points: [
                "Revenue, costs and profit over time",
                "Compare any two periods side by side",
                "Daily, weekly and monthly views",
            ],
            visual: "analytics.period",
        },
        {
            eyebrow: "Products & margins",
            title: "Know what is working.",
            accent: "And what is not.",
            body:
                "Go beyond totals. See which products earn the most margin, which are quietly tying up your money, and where profit is leaking away.",
            points: [
                "Best sellers and slow movers",
                "Margin by product and category",
                "Busiest days and best customers",
            ],
            visual: "analytics.ranked",
        },
    ],

    benefits: {
        eyebrow: "Why it matters",
        title: "What analytics does",
        accent: "for your business.",
        items: [
            { icon: "trend", title: "See trends early", body: "Spot a slowdown or a surge while there is still time to respond." },
            { icon: "coins", title: "Protect your margins", body: "Know which products really make you money, not just which ones sell most." },
            { icon: "target", title: "Plan stock and cash", body: "Order and spend with a clear view of what usually happens next." },
            { icon: "shield", title: "A record you can stand behind", body: "A clear performance history to share with partners, lenders or investors when the time comes." },
        ],
    },

    related: ["/solutions/software/sales", "/solutions/software/cashflow", "/solutions/software/inventory"],

    cta: {
        title: "Put your numbers",
        accent: "to work.",
        body: "Start with the records you already keep. Plurse turns them into the clarity you need to run and grow your business.",
    },
};