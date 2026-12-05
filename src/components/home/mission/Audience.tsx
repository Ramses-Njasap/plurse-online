// src/components/home/mission/Audience.tsx
// "Who it's for" — four tiles, one line each.

import Link from "next/link";
import type { ReactNode } from "react";
import { AUDIENCES, type AudienceIcon } from "@/data/home/mission";

const ICON_PROPS = {
    width: 20, height: 20, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    "aria-hidden": true,
};

const ICONS: Record<AudienceIcon, ReactNode> = {
    product: (
        <svg {...ICON_PROPS}>
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
    ),
    service: (
        <svg {...ICON_PROPS}>
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
    ),
    founder: (
        <svg {...ICON_PROPS}>
            <path d="M9 18h6M10 22h4" />
            <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
        </svg>
    ),
    investor: (
        <svg {...ICON_PROPS}>
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    ),
};

export default function Audience() {
    return (
        <section className="relative z-10 px-5 sm:px-8 py-24 sm:py-32">
            <div className="max-w-6xl mx-auto">

                {/* ── Header ── */}
                <div className="text-center mb-14">
                    <p
                        className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-5"
                        style={{ color: "var(--brand)" }}
                    >
                        Who it&apos;s for
                    </p>
                    <h2
                        className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.15]"
                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        Built for every
                        <span style={{ color: "var(--brand)" }}> growing business.</span>
                    </h2>
                </div>

                {/* ── Tiles ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {AUDIENCES.map(a => (
                        <article
                            key={a.id}
                            className="flex flex-col gap-3 p-5 rounded-2xl"
                            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                        >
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
                                {ICONS[a.icon]}
                            </span>

                            <h3
                                className="text-[16px] font-bold tracking-[-0.01em]"
                                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                            >
                                {a.title}
                            </h3>

                            <p className="text-[14px] leading-[1.6]" style={{ color: "var(--text-muted)" }}>
                                {a.body}
                            </p>

                            {a.cta && (
                                <Link
                                    href={a.cta.href}
                                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold mt-auto"
                                    style={{ color: "var(--brand)" }}
                                >
                                    {a.cta.label}
                                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
                                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}