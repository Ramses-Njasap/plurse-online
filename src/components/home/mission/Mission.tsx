// src/components/home/mission/Mission.tsx
// "What we do" — the six pillars at a glance.

import { Fragment } from "react";
import type { ReactNode } from "react";
import { PILLARS, CHAIN, type PillarIcon } from "@/data/home/mission";
import StatusBadge from "./StatusBadge";

const ICON_PROPS = {
    width: 20, height: 20, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    "aria-hidden": true,
};

const ICONS: Record<PillarIcon, ReactNode> = {
    software: (
        <svg {...ICON_PROPS}>
            <rect x="3" y="3" width="7" height="9" rx="1.5" />
            <rect x="14" y="3" width="7" height="5" rx="1.5" />
            <rect x="14" y="12" width="7" height="9" rx="1.5" />
            <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
    ),
    intelligence: (
        <svg {...ICON_PROPS}>
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
    ),
    masterclasses: (
        <svg {...ICON_PROPS}>
            <path d="M22 10 12 5 2 10l10 5 10-5z" />
            <path d="M6 12v5c3 2 9 2 12 0v-5" />
        </svg>
    ),
    community: (
        <svg {...ICON_PROPS}>
            <circle cx="9" cy="7" r="4" />
            <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.87" />
        </svg>
    ),
    assessment: (
        <svg {...ICON_PROPS}>
            <rect x="8" y="2" width="8" height="4" rx="1" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <path d="m9 14 2 2 4-4" />
        </svg>
    ),
    capital: (
        <svg {...ICON_PROPS}>
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    ),
};

export default function Mission() {
    return (
        <section id="ecosystem" className="relative z-10 px-5 sm:px-8 py-24 sm:py-32 scroll-mt-20">
            <div className="max-w-6xl mx-auto">

                {/* ── Header ── */}
                <div className="text-center mb-10">
                    <p
                        className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-5"
                        style={{ color: "var(--brand)" }}
                    >
                        What we do
                    </p>
                    <h2
                        className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.15]"
                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        One platform for every stage
                        <br className="hidden sm:block" />
                        <span style={{ color: "var(--brand)" }}> of growing a business.</span>
                    </h2>
                </div>

                {/* ── The tagline as a flow ── */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
                    {CHAIN.map((label, i) => (
                        <Fragment key={label}>
                            {i > 0 && (
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden style={{ color: "var(--text-subtle)" }}>
                                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                            <span
                                className="text-[13px] font-medium px-3.5 py-1.5 rounded-full"
                                style={{
                                    background: "var(--surface)",
                                    border: "1px solid var(--border)",
                                    color: "var(--foreground)",
                                }}
                            >
                                {label}
                            </span>
                        </Fragment>
                    ))}
                </div>

                {/* ── Pillars ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {PILLARS.map(p => (
                        <article
                            key={p.id}
                            className="flex flex-col gap-3 p-5 rounded-2xl"
                            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <span
                                    className="flex items-center justify-center rounded-lg"
                                    style={{
                                        width: "38px",
                                        height: "38px",
                                        background: "var(--brand-light)",
                                        color: "var(--brand)",
                                        border: "1px solid rgba(59,130,246,0.18)",
                                    }}
                                >
                                    {ICONS[p.icon]}
                                </span>
                                <StatusBadge status={p.status} />
                            </div>

                            <h3
                                className="text-[17px] font-bold tracking-[-0.015em] leading-snug"
                                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                            >
                                {p.title}
                            </h3>

                            <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-muted)" }}>
                                {p.body}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}