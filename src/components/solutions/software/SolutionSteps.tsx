// src/components/solution-pages/SolutionSteps.tsx
// "How it works": three numbered steps on a hairline grid.

import type { SolutionContent } from "@/data/solutions/software/types";
import SectionHeading from "./SectionHeading";

export default function SolutionSteps({ overview }: { overview: SolutionContent["overview"] }) {
    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-20 sm:py-28"
            style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-6xl mx-auto">
                <SectionHeading
                    align="split"
                    eyebrow={overview.eyebrow}
                    title={overview.title}
                    accent={overview.accent}
                    description={overview.description}
                />

                <ol
                    className="grid grid-cols-1 md:grid-cols-3 gap-px mt-14 list-none p-0"
                    style={{ background: "var(--border)", border: "1px solid var(--border)", borderRadius: "16px", overflow: "hidden" }}
                >
                    {overview.steps.map((step, i) => (
                        <li
                            key={step.title}
                            className="flex flex-col gap-5 p-7 sm:p-8"
                            style={{ background: "var(--background)" }}
                        >
                            <span
                                className="font-bold"
                                style={{
                                    fontSize: "clamp(2.25rem, 3.5vw, 3rem)",
                                    lineHeight: 1,
                                    letterSpacing: "-0.04em",
                                    color: "var(--brand)",
                                    fontFamily: "var(--font-geist-mono)",
                                }}
                            >
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <p
                                    className="text-[16px] font-bold tracking-[-0.01em] mb-2"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    {step.title}
                                </p>
                                <p className="text-[14px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
                                    {step.body}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}