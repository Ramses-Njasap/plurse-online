// src/components/about/Pillars.tsx
// AboutPillars.tsx — Zone 3
// Six pillars of what Plurse is building — numbered, editorial

import { VISION_PILLARS } from "@/data/about/vision";
import StatusPill from "./StatusPill";

const NAVBAR_H = 68;
const SECTION_MIN_H = `calc(100vh - ${NAVBAR_H}px)`;


const Pillars = () => {
    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-24 sm:py-32"
            style={{ minHeight: SECTION_MIN_H, background: "var(--background)", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center" }}
        >
            <div className="max-w-6xl mx-auto w-full">

                {/* Header */}
                <div className="mb-16">
                    <p
                        className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4"
                        style={{ color: "var(--brand)" }}
                    >
                        What we&apos;re building
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                        <h2
                            className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] leading-[1.12]"
                            style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", margin: 0 }}
                        >
                            Six pillars.
                            <br />
                            <span style={{ color: "var(--brand)" }}>One platform.</span>
                        </h2>
                        <p
                            className="text-[14px] leading-[1.7] sm:text-right"
                            style={{ color: "var(--text-muted)", maxWidth: "360px", margin: 0, flexShrink: 0 }}
                        >
                            Plurse is growing into a complete business growth platform for
                            Africa — from the software that runs a business to the support
                            that helps it grow.
                        </p>
                    </div>
                </div>

                {/* Pillars grid — hairlines come from the 1px gap over a border-coloured background */}
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px"
                    style={{
                        background: "var(--border)",
                        border: "1px solid var(--border)",
                        borderRadius: "16px",
                        overflow: "hidden",
                    }}
                >
                    {VISION_PILLARS.map((pillar, i) => (
                        <div
                            key={pillar.id}
                            className="flex flex-col p-7 sm:p-8 gap-5"
                            style={{ background: "var(--surface)" }}
                        >
                            {/* Number */}
                            <span
                                className="font-bold"
                                style={{
                                    fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
                                    color: i === 0 ? "var(--brand)" : "var(--border-strong)",
                                    fontFamily: "var(--font-geist-mono)",
                                    lineHeight: 1,
                                    letterSpacing: "-0.04em",
                                }}
                            >
                                {pillar.number}
                            </span>

                            {/* Label + description */}
                            <div>
                                <p
                                    className="text-[15px] font-bold tracking-[-0.01em] mb-2"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    {pillar.label}
                                </p>
                                <p
                                    className="text-[13.5px] leading-[1.7]"
                                    style={{ color: "var(--text-muted)" }}
                                >
                                    {pillar.desc}
                                </p>
                            </div>

                            {/* Status badge */}
                            <div className="mt-auto">
                                <StatusPill status={pillar.status} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Pillars;