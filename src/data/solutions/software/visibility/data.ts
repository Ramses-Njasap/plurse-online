// src/data/solution-pages/visibility.ts
import type { SolutionContent } from "../types";

export const visibility: SolutionContent = {
    slug: "visibility",
    name: "Business Visibility",
    status: "live",
    meta: {
        title: "Business Visibility",
        description:
            "Help customers find you on Google Maps and Google Search with accurate details, photos and reviews. Business visibility from Plurse.",
    },

    hero: {
        headline: ["Customers are already searching."],
        accent: "Make sure they find you.",
        body:
            "Plurse helps your business show up on Google Maps and Google Search with accurate details, fresh photos and reviews you can act on, so nearby customers can find you, trust you and walk in.",
        visual: "visibility.listing",
        badge: { title: "Google Maps & Search", text: "Be there when customers look" },
        highlights: [
            { icon: "pin", label: "Google Maps and Search" },
            { icon: "check", label: "Details that stay accurate" },
            { icon: "star", label: "Reviews in one place" },
        ],
    },

    overview: {
        eyebrow: "How it works",
        title: "From hard to find",
        accent: "to easy to choose.",
        description:
            "Set up your business profile once, keep it current, and see how customers find you.",
        steps: [
            { title: "Set up your profile", body: "Add your business name, category, address, opening hours and contact details once, with photos that show what you offer." },
            { title: "Keep it current", body: "Update hours, photos and offers so what customers see online is what they find in person." },
            { title: "Watch and respond", body: "See how people find you and keep on top of reviews, so every customer feels heard." },
        ],
    },

    features: [
        {
            eyebrow: "Google Maps & Search",
            title: "Appear when it",
            accent: "matters most.",
            body:
                "Most customers check Google before they visit. A complete, accurate profile puts your business on the map, with the address, opening hours, phone number and photos people need to decide.",
            points: [
                "Accurate address, hours and contact details",
                "Photos of your shop, products and team",
                "The categories and services customers search for",
            ],
            visual: "visibility.profile",
        },
        {
            eyebrow: "Reviews & reputation",
            title: "Turn happy customers into",
            accent: "your best advertising.",
            body:
                "Reviews often decide who gets the visit. See what customers are saying, reply promptly and spot the patterns that point to what to fix or promote.",
            points: [
                "All your reviews in one place",
                "Prompt, consistent replies",
                "Repeat praise and repeat complaints, spotted early",
            ],
            visual: "visibility.reviews",
        },
    ],

    benefits: {
        eyebrow: "Why it matters",
        title: "What visibility does",
        accent: "for your business.",
        items: [
            { icon: "search", title: "More people find you", body: "Appear in nearby searches for what you sell, not only when someone already knows your name." },
            { icon: "star", title: "More trust before the first visit", body: "A complete profile with photos and replies shows customers you are open, real and reliable." },
            { icon: "clock", title: "No wrong-hours surprises", body: "Accurate opening hours and details mean fewer wasted trips and fewer disappointed customers." },
            { icon: "trend", title: "Know what is working", body: "See how customers find you and which actions bring them through the door." },
        ],
    },

    related: ["/solutions/software/marketing", "/solutions/software/customers", "/solutions/software/analytics"],

    cta: {
        title: "Help customers",
        accent: "find your door.",
        body: "Start with Plurse today and make your business easier to find, easier to trust and easier to choose.",
    },

    footnote:
        "Google, Google Maps and Google Business Profile are trademarks of Google LLC. Plurse is not affiliated with or endorsed by Google.",
};