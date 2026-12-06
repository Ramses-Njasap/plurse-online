// src/app/(base)/policies/page.tsx
// The unified policy page: a summary of every policy with links to each one.

import type { Metadata } from "next";
import PolicyHub from "@/components/policies/PolicyHub";
import { assertPublishable } from "@/data/policies";
import { LEGAL_STATUS } from "@/data/policies/config";

export const metadata: Metadata = {
    title: "Policies and Agreements — Plurse",
    description:
        "Plurse's terms, privacy, licensing, payment and partner policies, with a summary of each and a page for every policy.",
    robots: LEGAL_STATUS === "draft" ? { index: false, follow: false } : undefined,
};

export default function Page() {
    assertPublishable();
    return <PolicyHub />;
}