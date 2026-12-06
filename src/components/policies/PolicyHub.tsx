// src/components/policies/PolicyHub.tsx
// /policies: a summary of every policy, grouped, with links to each one.

import Link from "next/link";
import Footer from "@/components/Footer";
import { POLICY_GROUPS, policiesInGroup } from "@/data/policies";
import { LAST_UPDATED, POLICY_VERSION } from "@/data/policies/config";
import PolicyCard from "./PolicyCard";
import DraftBanner from "./DraftBanner";

// The few commitments people most often look for. Each links to the policy that governs it.
const GLANCE = [
    {
        title: "Your desktop records stay on your computer",
        body: "The Plurse desktop app stores your business records locally. Nothing is sent to Plurse unless you turn on a feature that shares data.",
        label: "Privacy Policy",
        href: "/policies/privacy",
    },
    {
        title: "We do not sell personal data",
        body: "Plurse does not sell personal data to advertisers.",
        label: "Privacy Policy",
        href: "/policies/privacy",
    },
    {
        title: "Prices are in XAF",
        body: "Prices and payments are in Central African CFA francs unless clearly stated otherwise.",
        label: "Payments and refunds",
        href: "/policies/payments-and-refunds",
    },
    {
        title: "No guaranteed outcomes",
        body: "Plurse's tools and programmes do not guarantee sales, profit, funding or business growth.",
        label: "Disclaimers",
        href: "/policies/disclaimers",
    },
];

export default function PolicyHub() {
    return (
        <main style={{ background: "var(--background)" }}>
            {/* ── Header ── */}
            <section className="relative z-10 px-5 sm:px-8 pt-16 sm:pt-24 pb-12">
                <div className="max-w-6xl mx-auto">
                    <p className="text-[11px] font-bold tracking-[0.22em] uppercase mb-6" style={{ color: "var(--brand)" }}>
                        Legal centre
                    </p>
                    <h1
                        className="font-bold tracking-[-0.035em] leading-[1.08] mb-6"
                        style={{
                            fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
                            color: "var(--foreground)",
                            fontFamily: "var(--font-geist-sans)",
                        }}
                    >
                        Policies and
                        <span style={{ color: "var(--brand)" }}> agreements.</span>
                    </h1>
                    <p className="text-[16.5px] leading-[1.8] mb-6" style={{ color: "var(--text-muted)", maxWidth: "620px" }}>
                        The rules and commitments that apply when you use Plurse. Each policy has its own page.
                        Start with the summary below, then read the policies that apply to you.
                    </p>
                    <p className="text-[12.5px]" style={{ color: "var(--text-subtle)" }}>
                        Version {POLICY_VERSION} · Last updated {LAST_UPDATED}
                    </p>

                    <div className="mt-8" style={{ maxWidth: "720px" }}>
                        <DraftBanner />
                    </div>
                </div>
            </section>

            {/* ── At a glance ── */}
            <section className="relative z-10 px-5 sm:px-8 pb-16" style={{ background: "var(--background)" }}>
                <div className="max-w-6xl mx-auto">
                    <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-5" style={{ color: "var(--text-subtle)" }}>
                        At a glance
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0">
                        {GLANCE.map(g => (
                            <li
                                key={g.title}
                                className="flex flex-col gap-2 p-5 rounded-2xl"
                                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                            >
                                <p
                                    className="text-[14.5px] font-bold tracking-[-0.01em] leading-snug"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    {g.title}
                                </p>
                                <p className="text-[13px] leading-[1.65] flex-1" style={{ color: "var(--text-muted)" }}>{g.body}</p>
                                <Link href={g.href} className="text-[12.5px] font-semibold" style={{ color: "var(--brand)" }}>
                                    {g.label} →
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── Every policy, grouped ── */}
            {POLICY_GROUPS.map((group, i) => {
                const policies = policiesInGroup(group.id);
                if (policies.length === 0) return null;
                return (
                    <section
                        key={group.id}
                        className="relative z-10 px-5 sm:px-8 py-14 sm:py-16"
                        style={{
                            background: i % 2 === 0 ? "var(--surface)" : "var(--background)",
                            borderTop: "1px solid var(--border)",
                        }}
                    >
                        <div className="max-w-6xl mx-auto">
                            <div className="mb-8">
                                <h2
                                    className="text-[1.5rem] sm:text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] mb-2"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    {group.title}
                                </h2>
                                <p className="text-[14.5px] leading-[1.7]" style={{ color: "var(--text-muted)", maxWidth: "560px" }}>
                                    {group.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {policies.map(policy => (
                                    <PolicyCard key={policy.slug} policy={policy} />
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}

            {/* ── Contact ── */}
            <section
                className="relative z-10 px-5 sm:px-8 py-16 text-center"
                style={{ background: "var(--background)", borderTop: "1px solid var(--border)" }}
            >
                <div className="max-w-xl mx-auto">
                    <h2
                        className="text-[1.5rem] font-bold tracking-[-0.025em] mb-3"
                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        Questions about a policy?
                    </h2>
                    <p className="text-[14.5px] leading-[1.7] mb-6" style={{ color: "var(--text-muted)" }}>
                        If something is unclear, or you need a policy explained, get in touch and we will help.
                    </p>
                    <Link href="/contact" className="btn-primary" style={{ fontSize: "15px", padding: "0.75rem 1.6rem", borderRadius: "0.625rem" }}>
                        Contact us
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}