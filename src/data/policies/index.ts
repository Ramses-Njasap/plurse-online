// src/data/policies/index.ts
// Registry for every policy page, plus the publish-time safety check.

import type { Policy, PolicyGroup, PolicyGroupId } from "./types";
import { LEGAL_STATUS, LEGAL_VALUES, TOKEN_LABELS } from "./config";
import { generalPolicies } from "./general";
import { conductPolicies } from "./conduct";
import { softwarePolicies } from "./software";
import { partnerPolicies } from "./partners";
import { futurePolicies } from "./future";

export const POLICY_GROUPS: PolicyGroup[] = [
    {
        id: "everyone",
        title: "Using Plurse",
        description: "The rules and commitments that apply to everyone who visits or uses Plurse.",
    },
    {
        id: "software",
        title: "Software, pricing and payments",
        description: "How the software is licensed, what it costs, and how payments, refunds and subscriptions work.",
    },
    {
        id: "partners",
        title: "Channel Partners and businesses",
        description: "Additional terms for Channel Partners and for businesses registered on Plurse.",
    },
    {
        id: "future",
        title: "Coming with future services",
        description: "These take effect only when the related service launches.",
    },
];

export const POLICIES: Policy[] = [
    ...generalPolicies,
    ...conductPolicies,
    ...softwarePolicies,
    ...partnerPolicies,
    ...futurePolicies,
];

export const getPolicy = (slug: string) => POLICIES.find(p => p.slug === slug);
export const policiesInGroup = (id: PolicyGroupId) => POLICIES.filter(p => p.group === id);

// ── Publish-time safety check ────────────────────────────────────────────────
const TOKEN_RE = /\{\{(\w+)\}\}/g;

function visibleText(policy: Policy): string[] {
    const out: string[] = [policy.title, policy.summary];
    if (policy.intro) out.push(policy.intro);
    for (const c of policy.clauses) {
        out.push(c.title);
        for (const b of c.blocks) {
            if (b.type === "p") out.push(b.text);
            else if (b.type === "list") out.push(...b.items);
            else out.push(...b.head, ...b.rows.flat());
        }
    }
    return out;
}

/** Keys used in policy text that have no value yet (or are not recognised at all). */
export function getMissingTokens(): string[] {
    const missing = new Set<string>();
    for (const policy of POLICIES) {
        for (const text of visibleText(policy)) {
            for (const m of text.matchAll(TOKEN_RE)) {
                const key = m[1];
                const value = (LEGAL_VALUES as Record<string, string | undefined>)[key];
                if (!value) missing.add(TOKEN_LABELS[key as keyof typeof TOKEN_LABELS] ?? `Unknown field: ${key}`);
            }
        }
    }
    return [...missing];
}

/** Call from the policy pages. In "published" mode it stops the build if any field is empty. */
export function assertPublishable() {
    if (LEGAL_STATUS !== "published") return;
    const missing = getMissingTokens();
    if (missing.length > 0) {
        throw new Error(
            `Policies are set to "published" but these fields in src/data/policies/config.ts are empty:\n - ${missing.join("\n - ")}`
        );
    }
}