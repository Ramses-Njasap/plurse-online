// src/components/policies/PolicyPage.tsx
// One policy on its own page.

import Link from "next/link";
import Footer from "@/components/Footer";
import type { Policy } from "@/data/policies/types";
import { getPolicy } from "@/data/policies";
import { LAST_UPDATED, LEGAL_STATUS, POLICY_VERSION } from "@/data/policies/config";
import Rich from "./Rich";
import DraftBanner from "./DraftBanner";
import ClauseBody from "./ClauseBody";
import PolicyToc from "./PolicyToc";

export default function PolicyPage({ policy }: { policy: Policy }) {
    const draft = LEGAL_STATUS === "draft";
    const related = policy.related
        .map(slug => getPolicy(slug))
        .filter((r): r is Policy => Boolean(r));

    return (
        <main style={{ background: "var(--background)" }}>
            {/* ── Header ── */}
            <section className="relative z-10 px-5 sm:px-8 pt-14 sm:pt-20 pb-10">
                <div className="max-w-6xl mx-auto">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] mb-8">
                        <Link href="/policies" style={{ color: "var(--brand)" }}>Policies</Link>
                        <span style={{ color: "var(--text-subtle)" }}>/</span>
                        <span style={{ color: "var(--text-muted)" }}>{policy.title}</span>
                    </nav>

                    <span
                        className="inline-block text-[10.5px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full mb-5"
                        style={{ background: "var(--brand-light)", color: "var(--brand)", border: "1px solid rgba(59,130,246,0.2)" }}
                    >
                        {policy.audience}
                    </span>

                    <h1
                        className="font-bold tracking-[-0.03em] leading-[1.1] mb-5"
                        style={{
                            fontSize: "clamp(1.9rem, 4.2vw, 3.1rem)",
                            color: "var(--foreground)",
                            fontFamily: "var(--font-geist-sans)",
                            maxWidth: "820px",
                        }}
                    >
                        {policy.title}
                    </h1>

                    <p className="text-[16px] leading-[1.8] mb-6" style={{ color: "var(--text-muted)", maxWidth: "680px" }}>
                        {policy.intro ?? policy.summary}
                    </p>

                    <p className="text-[12.5px]" style={{ color: "var(--text-subtle)" }}>
                        Version {POLICY_VERSION} · Last updated {LAST_UPDATED} · Effective <Rich text="{{effectiveDate}}" />
                    </p>

                    <div className="mt-8" style={{ maxWidth: "720px" }}>
                        <DraftBanner futureNote={policy.status === "future" ? policy.futureNote : undefined} />
                    </div>

                    {draft && policy.draftNote && (
                        <div
                            className="mt-4 rounded-xl px-4 py-3.5 text-[13px] leading-[1.7]"
                            style={{
                                maxWidth: "720px",
                                background: "var(--surface-muted)",
                                border: "1px dashed var(--border-strong)",
                                color: "var(--text-muted)",
                            }}
                        >
                            <strong style={{ color: "var(--foreground)" }}>Draft note (hidden once published): </strong>
                            {policy.draftNote}
                        </div>
                    )}
                </div>
            </section>

            {/* ── Body ── */}
            <section
                className="relative z-10 px-5 sm:px-8 py-12 sm:py-16"
                style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
            >
                <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[230px_1fr] lg:gap-16">
                    <PolicyToc clauses={policy.clauses} />

                    <article style={{ maxWidth: "720px" }}>
                        {policy.clauses.map((clause, i) => (
                            <section
                                key={clause.title}
                                id={`clause-${i + 1}`}
                                className="scroll-mt-24 py-8"
                                style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)", paddingTop: i === 0 ? 0 : undefined }}
                            >
                                <h2
                                    className="flex gap-3 text-[18px] font-bold tracking-[-0.015em] leading-snug mb-4"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    <span style={{ fontFamily: "var(--font-geist-mono)", color: "var(--brand)", minWidth: "26px" }}>
                                        {i + 1}
                                    </span>
                                    <span>{clause.title}</span>
                                </h2>

                                <div className="pl-0 sm:pl-[38px]">
                                    <ClauseBody blocks={clause.blocks} />

                                    {draft && clause.draftNote && (
                                        <div
                                            className="mt-4 rounded-lg px-4 py-3 text-[12.5px] leading-[1.7]"
                                            style={{
                                                background: "var(--surface-muted)",
                                                border: "1px dashed var(--border-strong)",
                                                color: "var(--text-muted)",
                                            }}
                                        >
                                            <strong style={{ color: "var(--foreground)" }}>Draft note (hidden once published): </strong>
                                            {clause.draftNote}
                                        </div>
                                    )}
                                </div>
                            </section>
                        ))}

                        {/* Contact */}
                        <div
                            className="mt-6 rounded-2xl p-6"
                            style={{ background: "var(--background)", border: "1px solid var(--border)" }}
                        >
                            <p className="text-[15px] font-bold mb-1.5" style={{ color: "var(--foreground)" }}>
                                Questions about this policy?
                            </p>
                            <p className="text-[13.5px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
                                Write to <Rich text="{{supportEmail}}" /> or use our{" "}
                                <Link href="/contact" style={{ color: "var(--brand)" }}>contact page</Link>.
                            </p>
                        </div>
                    </article>
                </div>
            </section>

            {/* ── Related ── */}
            {related.length > 0 && (
                <section
                    className="relative z-10 px-5 sm:px-8 py-14"
                    style={{ background: "var(--background)", borderTop: "1px solid var(--border)" }}
                >
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-end justify-between gap-4 mb-6">
                            <h2
                                className="text-[1.25rem] font-bold tracking-[-0.02em]"
                                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                            >
                                Related policies
                            </h2>
                            <Link href="/policies" className="text-[13px] font-semibold" style={{ color: "var(--brand)" }}>
                                All policies →
                            </Link>
                        </div>
                        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0">
                            {related.map(r => (
                                <li key={r.slug}>
                                    <Link
                                        href={`/policies/${r.slug}`}
                                        className="flex h-full flex-col gap-1.5 p-5 rounded-2xl transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
                                        style={{ background: "var(--surface)", border: "1px solid var(--border)", textDecoration: "none" }}
                                    >
                                        <span className="text-[14.5px] font-bold leading-snug" style={{ color: "var(--foreground)" }}>
                                            {r.title}
                                        </span>
                                        <span className="text-[12.5px] leading-[1.6]" style={{ color: "var(--text-muted)" }}>
                                            {r.audience}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <Footer />
        </main>
    );
}