// src/components/solution-pages/SolutionHero.tsx

import Link from "next/link";
import type { SolutionContent } from "@/data/solutions/software/types";
import { VISUALS } from "./visuals";
import { VisualFrame } from "./visuals/primitives";
import { Icon } from "./Icons";
import CtaButtons from "./CtaButtons";

export default function SolutionHero({ content }: { content: SolutionContent }) {
    const { name, status, hero } = content;
    const Visual = VISUALS[hero.visual];

    return (
        <section
            className="relative z-10 px-5 sm:px-8"
            style={{ paddingTop: "clamp(2.5rem, 7vh, 5rem)", paddingBottom: "clamp(2.5rem, 6vh, 4.5rem)" }}
        >
            <div className="max-w-6xl mx-auto">
                <div
                    className="grid gap-14 lg:gap-16 items-center lg:grid-cols-[1.05fr_1fr]"
                    style={{ minHeight: "min(620px, calc(100vh - 300px))" }}
                >
                    {/* ── Text ── */}
                    <div className="flex flex-col items-start">
                        {/* Breadcrumb */}
                        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] mb-6">
                            <Link href="/solutions" style={{ color: "var(--brand)" }}>Solutions</Link>
                            <span style={{ color: "var(--text-subtle)" }}>/</span>
                            <span style={{ color: "var(--text-muted)" }}>{name}</span>
                        </nav>

                        {/* Eyebrow pill (+ status when not live) */}
                        <div className="flex flex-wrap items-center gap-2 mb-6">
                            <div
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full select-none"
                                style={{ background: "var(--brand-light)", border: "1px solid rgba(59,130,246,0.2)" }}
                            >
                                <span className="block w-3 h-[1.5px] rounded-full" style={{ background: "var(--brand)" }} />
                                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase" style={{ color: "var(--brand)" }}>
                                    {name}
                                </span>
                            </div>
                            {status === "soon" && (
                                <span
                                    className="text-[10.5px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full"
                                    style={{ background: "var(--surface-muted)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                                >
                                    Coming soon
                                </span>
                            )}
                            {content.paid && (
                                <span
                                    className="text-[10.5px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full"
                                    style={{ background: "var(--surface)", color: "var(--text-muted)", border: "1px solid var(--border-strong)" }}
                                >
                                    {content.paid.label}
                                </span>
                            )}
                        </div>

                        {/* Headline */}
                        <h1
                            className="font-bold tracking-[-0.035em] leading-[1.06] mb-6"
                            style={{
                                fontSize: "clamp(2.3rem, 4.8vw, 3.9rem)",
                                color: "var(--foreground)",
                                fontFamily: "var(--font-geist-sans)",
                            }}
                        >
                            {hero.headline.map(line => (
                                <span key={line} className="block">{line}</span>
                            ))}
                            <span className="block" style={{ color: "var(--brand)" }}>{hero.accent}</span>
                        </h1>

                        <p
                            className="text-[16px] sm:text-[17px] leading-[1.8] mb-9"
                            style={{ color: "var(--text-muted)", maxWidth: "520px" }}
                        >
                            {hero.body}
                        </p>

                        <CtaButtons status={status} />

                        {content.paid && (
                            <p className="text-[12.5px] leading-[1.6] mt-4" style={{ color: "var(--text-subtle)", maxWidth: "460px" }}>
                                {content.paid.note}
                            </p>
                        )}
                    </div>

                    {/* ── Visual ── */}
                    <div className="relative pb-6">
                        <VisualFrame>
                            <Visual />
                        </VisualFrame>

                        {hero.badge && (
                            <div
                                className="absolute right-3 sm:right-6 bottom-0 rounded-xl px-4 py-3"
                                style={{
                                    background: "var(--surface)",
                                    border: "1px solid var(--border)",
                                    boxShadow: "0 12px 32px rgba(15,23,42,0.12)",
                                }}
                            >
                                <p className="text-[13px] font-bold tracking-[-0.01em]" style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}>
                                    {hero.badge.title}
                                </p>
                                <p className="text-[11.5px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                                    {hero.badge.text}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── At-a-glance strip ── */}
                <ul
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-14 pt-8 list-none p-0"
                    style={{ borderTop: "1px solid var(--border)" }}
                >
                    {hero.highlights.map(h => (
                        <li key={h.label} className="flex items-center gap-3">
                            <span
                                className="flex items-center justify-center rounded-lg shrink-0"
                                style={{
                                    width: "34px",
                                    height: "34px",
                                    background: "var(--surface)",
                                    color: "var(--brand)",
                                    border: "1px solid var(--border)",
                                }}
                            >
                                <Icon name={h.icon} size={17} />
                            </span>
                            <span className="text-[14px] font-medium" style={{ color: "var(--foreground)" }}>
                                {h.label}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}