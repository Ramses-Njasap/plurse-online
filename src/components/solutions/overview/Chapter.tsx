// src/components/solutions/overview/Chapter.tsx
// One solution area: why it exists, what it includes, what it delivers.

import Link from "next/link";
import { isItemSoon, type SolutionCategory } from "@/data/nav/solutions";
import type { Chapter as ChapterContent } from "@/data/solutions/overview";
import ChapterArt from "./ChapterArt";
import StatusChip from "./StatusChip";
import { Arrow } from "./Icons";

interface Props {
    category: SolutionCategory;
    chapter: ChapterContent;
    index: number;
}

const label = (text: string) => (
    <p className="text-[11px] font-bold tracking-[0.18em] uppercase mb-2.5" style={{ color: "var(--text-subtle)" }}>
        {text}
    </p>
);

export default function Chapter({ category, chapter, index }: Props) {
    const soon = Boolean(category.comingSoon);
    const reverse = index % 2 === 1;
    const number = String(index + 1).padStart(2, "0");

    return (
        <section
            id={category.id}
            className="relative z-10 overflow-hidden px-5 sm:px-8 py-20 sm:py-28 scroll-mt-20"
            style={{
                background: index % 2 === 0 ? "var(--background)" : "var(--surface)",
                borderTop: "1px solid var(--border)",
            }}
        >
            <div className="max-w-6xl mx-auto grid gap-12 lg:gap-20 items-center lg:grid-cols-2">
                {/* ── Text ── */}
                <div className={reverse ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                        <span
                            aria-hidden
                            className="font-bold leading-none"
                            style={{
                                fontSize: "clamp(3.25rem, 7vw, 5rem)",
                                letterSpacing: "-0.05em",
                                color: "transparent",
                                WebkitTextStroke: "1.5px var(--border-strong)",
                                fontFamily: "var(--font-geist-mono)",
                            }}
                        >
                            {number}
                        </span>
                        <StatusChip soon={soon} />
                    </div>

                    <h2
                        className="font-bold tracking-[-0.03em] leading-[1.1] mb-3"
                        style={{
                            fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
                            color: "var(--foreground)",
                            fontFamily: "var(--font-geist-sans)",
                        }}
                    >
                        {category.name}
                    </h2>
                    <p
                        className="text-[1.15rem] sm:text-[1.3rem] font-semibold tracking-[-0.015em] mb-8"
                        style={{ color: "var(--brand)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        {chapter.tagline}
                    </p>

                    <div className="mb-7">
                        {label("Why it exists")}
                        <p className="text-[15.5px] leading-[1.85]" style={{ color: "var(--text-muted)" }}>{chapter.why}</p>
                    </div>

                    <div className="mb-7">
                        {label("What it includes")}
                        <p className="text-[15.5px] leading-[1.85] mb-5" style={{ color: "var(--text-muted)" }}>{chapter.how}</p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 list-none p-0 m-0">
                            {category.items.map(item => {
                                const itemSoon = isItemSoon(category, item);
                                const inner = (
                                    <>
                                        <span className="text-[13.5px] font-medium leading-snug">{item.label}</span>
                                        {itemSoon && !soon && (
                                            <span className="text-[9.5px] font-bold tracking-[0.1em] uppercase" style={{ color: "var(--brand)" }}>
                                                Soon
                                            </span>
                                        )}
                                        {!itemSoon && (
                                            <span className="shrink-0" style={{ color: "var(--text-subtle)" }}><Arrow size={12} /></span>
                                        )}
                                    </>
                                );
                                return (
                                    <li key={item.label} style={{ borderBottom: "1px solid var(--border)" }}>
                                        {itemSoon ? (
                                            <span
                                                aria-disabled="true"
                                                className="flex items-center justify-between gap-3 py-2.5"
                                                style={{ color: "var(--foreground)", opacity: 0.55, cursor: "default" }}
                                            >
                                                {inner}
                                            </span>
                                        ) : (
                                            <Link
                                                href={item.href}
                                                className="flex items-center justify-between gap-3 py-2.5 transition-colors hover:text-[var(--brand)]"
                                                style={{ color: "var(--foreground)" }}
                                            >
                                                {inner}
                                            </Link>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div
                        className="inline-flex items-center gap-3 rounded-full pl-1.5 pr-5 py-1.5"
                        style={{ background: "var(--brand-light)", border: "1px solid rgba(59,130,246,0.2)" }}
                    >
                        <span
                            className="text-[10px] font-bold tracking-[0.14em] uppercase rounded-full px-3 py-1.5 text-white"
                            style={{ background: "var(--brand)" }}
                        >
                            Outcome
                        </span>
                        <span className="text-[13.5px] font-semibold" style={{ color: "var(--foreground)" }}>
                            {chapter.outcome}
                        </span>
                    </div>
                </div>

                {/* ── Art ── */}
                <div className={reverse ? "lg:order-1" : ""}>
                    <ChapterArt kind={category.icon} label={`${number} · ${category.name}`} />
                </div>
            </div>
        </section>
    );
}