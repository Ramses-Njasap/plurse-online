// src/components/solution-pages/RelatedSolutions.tsx
// "Works with the rest of Plurse": links to related solutions.

import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { getSolutionByHref, SOLUTION_BLURBS } from "@/data/solutions/software/navigation";

export default function RelatedSolutions({ hrefs }: { hrefs: string[] }) {
    const items = hrefs
        .map(href => ({ href, label: getSolutionByHref(href)?.label, blurb: SOLUTION_BLURBS[href] }))
        .filter(i => i.label);

    if (items.length === 0) return null;

    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-20 sm:py-28"
            style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-6xl mx-auto">
                <SectionHeading
                    align="split"
                    eyebrow="Better together"
                    title="Works with the rest"
                    accent="of Plurse."
                    description="Every solution shares the same records, so each one makes the others more useful."
                />

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 list-none p-0">
                    {items.map(item => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="group flex h-full flex-col gap-3 p-6 rounded-2xl transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
                                style={{ background: "var(--background)", border: "1px solid var(--border)", textDecoration: "none" }}
                            >
                                <p
                                    className="text-[16px] font-bold tracking-[-0.01em]"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    {item.label}
                                </p>
                                <p className="text-[13.5px] leading-[1.7] flex-1" style={{ color: "var(--text-muted)" }}>
                                    {item.blurb}
                                </p>
                                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: "var(--brand)" }}>
                                    Explore
                                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}