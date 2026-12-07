// src/components/solutions/overview/AudienceExplorer.tsx
// "Find your place": pick who you are, see what each solution does for you.

"use client";

import { useState } from "react";
import Link from "next/link";
import { SOLUTION_CATEGORIES } from "@/data/nav/solutions";
import { AUDIENCES, CHAPTERS, type AudienceId } from "@/data/solutions/overview";
import { Arrow, AudienceGlyph, CategoryGlyph } from "./Icons";
import StatusChip from "./StatusChip";

export default function AudienceExplorer() {
    const [active, setActive] = useState<AudienceId>("owners");
    const audience = AUDIENCES.find(a => a.id === active) ?? AUDIENCES[0];

    return (
        <section
            id="for-you"
            className="relative z-10 px-5 sm:px-8 py-24 sm:py-32 scroll-mt-20"
            style={{ background: "var(--background)", borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-6xl mx-auto">
                {/* ── Header ── */}
                <div className="text-center mb-12">
                    <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-5" style={{ color: "var(--brand)" }}>
                        Built for everyone on the platform
                    </p>
                    <h2
                        className="font-bold tracking-[-0.03em] leading-[1.12]"
                        style={{ fontSize: "clamp(2rem, 4.4vw, 3rem)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        Find your place
                        <span style={{ color: "var(--brand)" }}> on Plurse.</span>
                    </h2>
                    <p className="text-[16px] leading-[1.75] mx-auto mt-5" style={{ color: "var(--text-muted)", maxWidth: "500px" }}>
                        Plurse is for more than business owners. Choose who you are and see what each solution does for you.
                    </p>
                </div>

                {/* ── Tabs ── */}
                <div
                    role="tablist"
                    aria-label="Who are you?"
                    className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
                >
                    {AUDIENCES.map(a => {
                        const selected = a.id === active;
                        return (
                            <button
                                key={a.id}
                                type="button"
                                role="tab"
                                id={`aud-tab-${a.id}`}
                                aria-selected={selected}
                                aria-controls="aud-panel"
                                onClick={() => setActive(a.id)}
                                className="inline-flex items-center gap-2 rounded-full whitespace-nowrap text-[13.5px] font-semibold shrink-0"
                                style={{
                                    padding: "0.6rem 1.1rem",
                                    cursor: "pointer",
                                    background: selected ? "var(--brand)" : "var(--surface)",
                                    color: selected ? "#ffffff" : "var(--foreground)",
                                    border: `1px solid ${selected ? "var(--brand)" : "var(--border-strong)"}`,
                                    boxShadow: selected ? "0 6px 20px var(--brand-ring)" : "none",
                                    transition: "background 180ms ease, color 180ms ease, box-shadow 180ms ease",
                                }}
                            >
                                <AudienceGlyph id={a.id} size={16} />
                                {a.label}
                            </button>
                        );
                    })}
                </div>

                {/* ── Panel ── */}
                <div
                    key={active}
                    id="aud-panel"
                    role="tabpanel"
                    aria-labelledby={`aud-tab-${active}`}
                    className="pl-fade grid gap-5 lg:grid-cols-[340px_1fr] mt-10"
                >
                    {/* Who */}
                    <div
                        className="flex flex-col gap-5 rounded-3xl p-7 sm:p-8"
                        style={{
                            background: "radial-gradient(120% 90% at 0% 0%, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0) 60%), var(--surface)",
                            border: "1px solid var(--border)",
                        }}
                    >
                        <span
                            className="flex items-center justify-center rounded-2xl"
                            style={{ width: "52px", height: "52px", background: "var(--brand)", color: "#fff", boxShadow: "0 10px 26px var(--brand-ring)" }}
                        >
                            <AudienceGlyph id={audience.id} size={24} />
                        </span>
                        <div>
                            <p className="text-[11px] font-bold tracking-[0.16em] uppercase mb-2" style={{ color: "var(--brand)" }}>
                                {audience.tagline}
                            </p>
                            <h3
                                className="text-[1.5rem] font-bold tracking-[-0.025em] leading-tight mb-3"
                                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                            >
                                {audience.label}
                            </h3>
                            <p className="text-[14.5px] leading-[1.75]" style={{ color: "var(--text-muted)" }}>{audience.intro}</p>
                        </div>
                        <Link
                            href={audience.cta.href}
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold mt-auto"
                            style={{ color: "var(--brand)" }}
                        >
                            {audience.cta.label}
                            <Arrow />
                        </Link>
                    </div>

                    {/* What each solution does for them */}
                    <ul className="flex flex-col gap-3 list-none p-0 m-0">
                        {SOLUTION_CATEGORIES.map(cat => {
                            const chapter = CHAPTERS[cat.id];
                            if (!chapter) return null;
                            const soon = Boolean(cat.comingSoon);
                            return (
                                <li key={cat.id}>
                                    <a
                                        href={`#${cat.id}`}
                                        className="flex gap-4 rounded-2xl p-5 transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
                                        style={{ background: "var(--surface)", border: "1px solid var(--border)", textDecoration: "none" }}
                                    >
                                        <span
                                            className="flex items-center justify-center rounded-xl shrink-0"
                                            style={{
                                                width: "40px",
                                                height: "40px",
                                                background: soon ? "rgba(100,116,139,0.08)" : "var(--brand-light)",
                                                color: soon ? "var(--text-muted)" : "var(--brand)",
                                                border: `1px solid ${soon ? "var(--border)" : "rgba(59,130,246,0.18)"}`,
                                            }}
                                        >
                                            <CategoryGlyph name={cat.icon} size={19} />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-1.5">
                                                <span className="text-[15px] font-bold tracking-[-0.01em]" style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}>
                                                    {cat.name}
                                                </span>
                                                <StatusChip soon={soon} />
                                            </span>
                                            <span className="block text-[14px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
                                                {chapter.benefits[active]}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>

            <style>{`
                @keyframes pl-fade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
                .pl-fade { animation: pl-fade 320ms ease both; }
                @media (prefers-reduced-motion: reduce) { .pl-fade { animation: none; } }
            `}</style>
        </section>
    );
}