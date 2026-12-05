// src/components/about/Pathway.tsx
// AboutPathway.tsx — Zone 3b
// How the pieces connect: from every transaction to a bigger vision.
// This is where the detail (and the honest disclosure) lives, not the homepage.

import { VISION_PATHWAY, VISION_PATHWAY_NOTE } from "@/data/about/vision";
import StatusPill from "./StatusPill";

const NAVBAR_H = 68;
const SECTION_MIN_H = `calc(100vh - ${NAVBAR_H}px)`;


const Pathway = () => {
    return (
        <section
            id="pathway"
            className="relative z-10 px-5 sm:px-8 py-24 sm:py-32 scroll-mt-20"
            style={{ minHeight: SECTION_MIN_H, background: "var(--surface)", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center" }}
        >
            <div
                className="max-w-6xl mx-auto w-full flex flex-col md:grid gap-12 md:gap-20 items-start"
                style={{ gridTemplateColumns: "1fr 1.2fr" }}
            >
                {/* Left: story + disclosure */}
                <div className="flex flex-col">
                    <p
                        className="text-[11px] font-bold tracking-[0.2em] uppercase mb-5"
                        style={{ color: "var(--brand)" }}
                    >
                        How it connects
                    </p>

                    <h2
                        className="font-bold tracking-[-0.025em] leading-[1.12] mb-6"
                        style={{
                            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                            color: "var(--foreground)",
                            fontFamily: "var(--font-geist-sans)",
                        }}
                    >
                        From every transaction
                        <br />
                        <span style={{ color: "var(--brand)" }}>to a bigger vision.</span>
                    </h2>

                    <p className="text-[15px] leading-[1.8] mb-4" style={{ color: "var(--text-muted)" }}>
                        Every sale, purchase and expense your business records is a data point.
                        Clear records build understanding. Understanding builds credibility.
                        And credibility opens doors.
                    </p>
                    <p className="text-[15px] leading-[1.8] mb-8" style={{ color: "var(--text-muted)" }}>
                        The pathway is open to product-based and service-based businesses alike.
                    </p>

                    {/* Good to know */}
                    <div
                        className="flex gap-3 p-5 rounded-2xl"
                        style={{ background: "var(--background)", border: "1px solid var(--border)" }}
                    >
                        <svg
                            width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden
                            className="shrink-0 mt-0.5" style={{ color: "var(--brand)" }}
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 16v-4M12 8h.01" />
                        </svg>
                        <p className="text-[13px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
                            <span className="font-semibold" style={{ color: "var(--foreground)" }}>Good to know. </span>
                            {VISION_PATHWAY_NOTE}
                        </p>
                    </div>
                </div>

                {/* Right: the five steps */}
                <ol className="flex flex-col list-none p-0 m-0">
                    {VISION_PATHWAY.map((step, i) => (
                        <li
                            key={step.id}
                            className="flex gap-5 py-6"
                            style={{
                                borderBottom: i < VISION_PATHWAY.length - 1 ? "1px solid var(--border)" : "none",
                                paddingTop: i === 0 ? 0 : undefined,
                            }}
                        >
                            <span
                                className="font-bold shrink-0"
                                style={{
                                    fontSize: "1.5rem",
                                    width: "36px",
                                    lineHeight: 1.2,
                                    color: step.status === "live" ? "var(--brand)" : "var(--border-strong)",
                                    fontFamily: "var(--font-geist-mono)",
                                    letterSpacing: "-0.04em",
                                }}
                            >
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                                    <p
                                        className="text-[15px] font-bold tracking-[-0.01em]"
                                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                    >
                                        {step.title}
                                    </p>
                                    <StatusPill status={step.status} />
                                </div>
                                <p className="text-[13.5px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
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

export default Pathway;