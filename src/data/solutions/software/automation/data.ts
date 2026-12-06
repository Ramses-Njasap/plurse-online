// src/data/solution-pages/automation.ts
import type { SolutionContent } from "../types";

export const automation: SolutionContent = {
    slug: "automation",
    name: "Business Automation",
    status: "live",
    meta: {
        title: "Business Automation",
        description:
            "Add a product and Plurse turns it into a post or ad and publishes it for you, automatically. Business automation from Plurse.",
    },

    // Add a `paid` block here (same shape as marketing.ts) if automation is billed too.

    hero: {
        headline: ["Add a product."],
        accent: "Plurse does the rest.",
        body:
            "Plurse turns your product details into posts and ads and publishes them for you, automatically. No downloading images, no copying text, no logging in to post by hand.",
        visual: "automation.pipeline",
        badge: { title: "Hands-off publishing", text: "From product photo to Facebook" },
        highlights: [
            { icon: "zap", label: "Publishing without manual steps" },
            { icon: "clock", label: "Posts that go out on schedule" },
            { icon: "eye", label: "A clear log of everything published" },
        ],
    },

    overview: {
        eyebrow: "How it works",
        title: "From manual posting",
        accent: "to hands-off publishing.",
        description:
            "Connect once. After that, your products can go online without you touching a thing.",
        steps: [
            { title: "Connect your pages once", body: "Link your Facebook page, and other platforms as they are added, a single time." },
            { title: "Add products as usual", body: "Add a product to Plurse with its photo, name and price, just as you already do." },
            { title: "Plurse posts for you", body: "Your product is turned into a post or ad and published automatically." },
        ],
    },

    features: [
        {
            eyebrow: "Set it once",
            title: "Choose the rules.",
            accent: "Let it run.",
            body:
                "Decide what should be posted and when. Plurse follows your settings every time, using the photos and details already in your inventory, so nothing has to be done by hand.",
            points: [
                "New products posted automatically",
                "Promotion paused when stock runs out",
                "You choose where and when posts go out",
            ],
            visual: "automation.rules",
        },
        {
            eyebrow: "Always in step",
            title: "Fewer manual tasks.",
            accent: "Nothing forgotten.",
            body:
                "Posting by hand gets skipped on busy days. Automation keeps your products visible on a steady rhythm and keeps a clear record of what was published and when.",
            points: [
                "Posts go out on schedule",
                "Your promotion stays in step with your stock",
                "A clear log of everything published",
            ],
            visual: "automation.activity",
        },
    ],

    benefits: {
        eyebrow: "Why it matters",
        title: "What automation does",
        accent: "for your business.",
        items: [
            { icon: "clock", title: "Time back every week", body: "Posting by hand takes time you do not have. Automation does it in the background." },
            { icon: "repeat", title: "Always consistent", body: "Your products appear regularly, even when you are busy with customers." },
            { icon: "zap", title: "No technical skills needed", body: "Connect once and add products as usual. Plurse handles the rest." },
            { icon: "shield", title: "You stay in control", body: "Decide what is published and where, and pause or change it any time." },
        ],
    },

    related: ["/solutions/software/marketing", "/solutions/software/inventory", "/solutions/software/visibility"],

    cta: {
        title: "Let Plurse handle",
        accent: "the posting.",
        body: "Start with Plurse today and let your products go online without the manual work.",
    },

    footnote:
        "Facebook is a trademark of Meta Platforms, Inc. Plurse is not affiliated with or endorsed by Meta.",
};