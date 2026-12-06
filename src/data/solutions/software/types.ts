// src/data/solution-pages/types.ts
// Shape of the content that drives every solution page built with the solution-pages kit.

export type SolutionStatus = "live" | "soon";

export type IconKey =
    | "search" | "star" | "clock" | "trend" | "coins" | "target" | "repeat"
    | "zap" | "users" | "shield" | "bell" | "eye" | "pin" | "chart" | "check";

export type VisualKey =
    | "analytics.dashboard" | "analytics.period" | "analytics.ranked"
    | "visibility.listing" | "visibility.profile" | "visibility.reviews"
    | "marketing.channels" | "marketing.sources" | "marketing.campaign"
    | "marketing.placements" | "marketing.creator"
    | "automation.rules" | "automation.flow" | "automation.activity"
    | "automation.pipeline";

export interface SolutionContent {
    slug: string;               // URL: /solutions/software/<slug>
    name: string;               // breadcrumb + eyebrow
    status: SolutionStatus;       // "soon" swaps the CTAs for "tell us you're interested"
    meta: { title: string; description: string };

    hero: {
        headline: string[];     // plain lines
        accent: string;       // last line, in brand colour
        body: string;
        visual: VisualKey;
        badge?: { title: string; text: string };
        highlights: { icon: IconKey; label: string }[];   // exactly 3 reads best
    };

    overview: {
        eyebrow: string;
        title: string;
        accent: string;
        description: string;
        steps: { title: string; body: string }[];  // 3 reads best
    };

    features: {                    // alternate sides automatically
        eyebrow: string;
        title: string;
        accent?: string;
        body: string;
        points: string[];
        visual: VisualKey;
    }[];

    benefits: {
        eyebrow: string;
        title: string;
        accent: string;
        items: { icon: IconKey; title: string; body: string }[];  // 4 reads best
    };

    related: string[];             // hrefs, e.g. "/solutions/software/sales"

    cta: { title: string; accent: string; body: string };

    footnote?: string;             // small print under the closing CTA

    // Shown when a solution is a paid service. Never put the price here until it is decided:
    // `label` is the small tag in the hero, `note` is the sentence under the buttons.
    paid?: { label: string; note: string };
}