// src/data/solution-pages/marketing.ts
import type { SolutionContent } from "../types";

export const marketing: SolutionContent = {
    slug: "marketing",
    name: "Advertising & Marketing Optimisation",
    status: "live",
    meta: {
        title: "Advertising & Marketing Optimisation",
        description:
            "Plurse creates online ads for your products and publishes them on Facebook, Instagram and across the web. A paid service from Plurse.",
    },

    // Paid service: say so, but do not show a price yet.
    paid: {
        label: "Paid service",
        note: "Advertising is a paid service. Subscription pricing will be announced.",
    },

    hero: {
        headline: ["Advertise your products"],
        accent: "without the guesswork.",
        body:
            "Plurse creates online ads for your products and publishes them on Facebook, Instagram and across the web. You choose what to promote. We handle the design, the wording and the setup.",
        visual: "marketing.placements",
        badge: { title: "Facebook · Instagram · Web", text: "Ads created for you" },
        highlights: [
            { icon: "target", label: "Ads created for you" },
            { icon: "users", label: "Facebook, Instagram and the web" },
            { icon: "chart", label: "Results you can see" },
        ],
    },

    overview: {
        eyebrow: "How it works",
        title: "From product",
        accent: "to live ad.",
        description:
            "Your product photos, names and prices are already in Plurse. We turn them into ads.",
        steps: [
            { title: "Choose what to promote", body: "Pick a product from your inventory. Its photo, name and price are already in Plurse." },
            { title: "We create the ad", body: "Plurse designs the ad and writes the message, ready for you to review." },
            { title: "Your ad goes live", body: "Your ad is published on Facebook, Instagram and across the web, and you can follow how it performs." },
        ],
    },

    features: [
        {
            eyebrow: "Ads created for you",
            title: "From product photo",
            accent: "to finished ad.",
            body:
                "You do not need design skills or a marketing team. Plurse takes the photos and details you already have and turns them into ads that look professional and speak to the customers you want to reach.",
            points: [
                "Built from your own product photos, names and prices",
                "Designed and written for you",
                "Made for Facebook, Instagram and the web",
            ],
            visual: "marketing.creator",
        },
        {
            eyebrow: "Results you can see",
            title: "Know what your ads",
            accent: "actually bring.",
            body:
                "Advertising only makes sense if you can see what it earns. Compare what each channel costs with the sales it brings, so you can repeat what works and drop what does not.",
            points: [
                "Every channel side by side",
                "Spend compared with sales",
                "Simple summaries, no marketing degree needed",
            ],
            visual: "marketing.channels",
        },
    ],

    benefits: {
        eyebrow: "Why it matters",
        title: "What advertising with Plurse does",
        accent: "for your business.",
        items: [
            { icon: "eye", title: "More people see your products", body: "Show what you sell to customers on the platforms they already use every day." },
            { icon: "zap", title: "No design or ad skills needed", body: "We handle the images, the wording and the setup, so you can stay focused on the business." },
            { icon: "clock", title: "Your time stays yours", body: "Advertising often gets postponed. This takes it off your to-do list." },
            { icon: "target", title: "Know what is worth repeating", body: "See what each ad cost and what it brought, then do more of what works." },
        ],
    },

    related: ["/solutions/software/automation", "/solutions/software/inventory", "/solutions/software/analytics"],

    cta: {
        title: "Put your products",
        accent: "in front of customers.",
        body: "Start with Plurse today and let us help you advertise what you sell.",
    },

    footnote:
        "Facebook and Instagram are trademarks of Meta Platforms, Inc. Plurse is not affiliated with or endorsed by Meta.",
};