// src/components/solution-pages/BenefitsGrid.tsx
// "Why it matters": four benefit cards.

import type { SolutionContent } from "@/data/solutions/software/types";
import SectionHeading from "./SectionHeading";
import { IconTile } from "./Icons";

export default function BenefitsGrid({ benefits }: { benefits: SolutionContent["benefits"] }) {
    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-20 sm:py-28"
            style={{ background: "var(--background)", borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-6xl mx-auto">
                <SectionHeading
                    align="center"
                    eyebrow={benefits.eyebrow}
                    title={benefits.title}
                    accent={benefits.accent}
                />

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 list-none p-0">
                    {benefits.items.map(item => (
                        <li
                            key={item.title}
                            className="flex flex-col gap-4 p-6 rounded-2xl transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
                            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                        >
                            <IconTile name={item.icon} />
                            <p
                                className="text-[15.5px] font-bold tracking-[-0.01em]"
                                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                            >
                                {item.title}
                            </p>
                            <p className="text-[13.5px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
                                {item.body}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}