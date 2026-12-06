// src/app/(base)/policies/[slug]/page.tsx
// One page per policy: /policies/privacy, /policies/channel-partner-agreement, and so on.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PolicyPage from "@/components/policies/PolicyPage";
import { POLICIES, assertPublishable, getPolicy } from "@/data/policies";
import { LEGAL_STATUS } from "@/data/policies/config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return POLICIES.map(policy => ({ slug: policy.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const policy = getPolicy(slug);
    if (!policy) return {};
    return {
        title: `${policy.title} — Plurse`,
        description: policy.summary,
        robots: LEGAL_STATUS === "draft" ? { index: false, follow: false } : undefined,
    };
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const policy = getPolicy(slug);
    if (!policy) notFound();

    assertPublishable();
    return <PolicyPage policy={policy} />;
}