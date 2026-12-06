// src/data/solution-pages/index.ts
// Registry of every solution built with the solution-pages kit.
// To add a page: create its data file, register it here, add a 10-line page.tsx.

import type { Metadata } from "next";
import type { SolutionContent } from "./types";
import { analytics } from "./analytics/data";
import { visibility } from "./visibility/data";
import { marketing } from "./marketing/data";
import { automation } from "./automation/data";

export type { SolutionContent } from "./types";

export const SOLUTION_CONTENT: Record<string, SolutionContent> = {
    analytics,
    visibility,
    marketing,
    automation,
};

export const getSolution = (slug: string): SolutionContent | undefined =>
    SOLUTION_CONTENT[slug];

export function solutionMetadata(slug: string): Metadata {
    const s = SOLUTION_CONTENT[slug];
    if (!s) return {};
    return {
        title: `${s.meta.title} — Plurse`,
        description: s.meta.description,
    };
}