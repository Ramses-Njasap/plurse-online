// src/data/solution-pages/navigation.ts
// Previous / next ordering and short blurbs, derived from the Solutions menu data
// so the menu and the pages can never disagree.

import { SOLUTION_CATEGORIES, type SolutionItem } from "@/data/nav/solutions";

const software = SOLUTION_CATEGORIES.find(c => c.id === "software");

// Every live software solution, in menu order.
export const LIVE_SOLUTIONS: SolutionItem[] = (software?.items ?? []).filter(i => !i.comingSoon);

export const getSolutionByHref = (href: string) =>
    (software?.items ?? []).find(i => i.href === href);

export function getNeighbours(href: string) {
    const n = LIVE_SOLUTIONS.length;
    const index = LIVE_SOLUTIONS.findIndex(i => i.href === href);
    if (index === -1 || n < 2) return { index, total: n, prev: null, next: null };
    return {
        index,
        total: n,
        prev: LIVE_SOLUTIONS[(index - 1 + n) % n],
        next: LIVE_SOLUTIONS[(index + 1) % n],
    };
}

// One line per solution, used on the "Works with the rest of Plurse" cards.
export const SOLUTION_BLURBS: Record<string, string> = {
    "/solutions/software/inventory": "Know exactly what you have, where it is and what it cost.",
    "/solutions/software/cashflow": "See where every franc goes and make every decision count.",
    "/solutions/software/sales": "Turn every sale into something you understand.",
    "/solutions/software/customers": "Know your customers by name and by habit.",
    "/solutions/software/team": "Roles, permissions and a log of every action.",
    "/solutions/software/visibility": "Be easy to find on Google Maps and Search.",
    "/solutions/software/marketing": "See which marketing actually brings customers.",
    "/solutions/software/analytics": "Clear trends and summaries from your own records.",
    "/solutions/software/automation": "Let routine checks and reminders run themselves.",
};