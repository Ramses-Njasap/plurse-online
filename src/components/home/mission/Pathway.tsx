// src/components/home/mission/Pathway.tsx
// The growth pathway as one glanceable row. Detail lives on its own page.

import { PATHWAY } from "@/data/home/mission";

export default function Pathway() {
    return (
        <section id="pathway" className="relative z-10 px-5 sm:px-8 py-24 sm:py-32 scroll-mt-20">
            <div className="max-w-6xl mx-auto">

                {/* ── Header ── */}
                <div className="text-center mb-14">
                    <p
                        className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-5"
                        style={{ color: "var(--brand)" }}
                    >
                        The growth pathway
                    </p>
                    <h2
                        className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.15]"
                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        From clear records
                        <br className="hidden sm:block" />
                        <span style={{ color: "var(--brand)" }}> to real opportunities.</span>
                    </h2>
                </div>

                {/* ── Steps ── */}
                <ol
                    className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 mx-auto list-none p-0"
                    style={{ maxWidth: "960px" }}
                >
                    {PATHWAY.map((step, i) => {
                        const live = step.status === "available";
                        return (
                            <li key={step.id} className="flex md:flex-col gap-4">
                                <div className="flex items-center md:w-full shrink-0">
                                    <span
                                        className="flex items-center justify-center w-9 h-9 rounded-full text-[13px] font-bold shrink-0"
                                        style={{
                                            background: live ? "var(--brand)" : "var(--brand-light)",
                                            color: live ? "#ffffff" : "var(--brand)",
                                            border: `1px solid ${live ? "var(--brand)" : "rgba(59,130,246,0.25)"}`,
                                        }}
                                    >
                                        {i + 1}
                                    </span>
                                    {i < PATHWAY.length - 1 && (
                                        <span
                                            aria-hidden
                                            className="hidden md:block flex-1 h-px ml-3 -mr-4"
                                            style={{ background: "var(--border-strong)" }}
                                        />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <h3
                                        className="text-[16px] font-bold tracking-[-0.01em] mb-1"
                                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                    >
                                        {step.title}
                                    </h3>
                                    <p className="text-[13.5px] leading-[1.6]" style={{ color: "var(--text-muted)" }}>
                                        {step.body}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ol>

                <p className="text-center text-[13.5px] mt-10" style={{ color: "var(--text-subtle)" }}>
                    Step 1 is live today. The rest is coming soon.
                </p>
            </div>
        </section>
    );
}