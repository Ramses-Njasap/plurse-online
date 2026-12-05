// src/components/about/Name.tsx
// AboutName.tsx — Zone 3c
// Where the name comes from: PURSE + PULSE + PLUS

import { VISION_NAME_PARTS } from "@/data/about/vision";

const NAVBAR_H = 68;
const SECTION_MIN_H = `calc(100vh - ${NAVBAR_H}px)`;


const Name = () => {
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
                        The name
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                        <h2
                            className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] leading-[1.12]"
                            style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)", margin: 0 }}
                        >
                            Three ideas.
                            <br />
                            <span style={{ color: "var(--brand)" }}>One name.</span>
                        </h2>
                        <p
                            className="text-[14px] leading-[1.7] sm:text-right"
                            style={{ color: "var(--text-muted)", maxWidth: "320px", margin: 0, flexShrink: 0 }}
                        >
                            Plurse blends three words that describe what every growing
                            business needs.
                        </p>
                    </div>
                </div>

                {/* Purse · Pulse · Plus */}
                <div
                    className="grid grid-cols-1 md:grid-cols-3 gap-px"
                    style={{
                        background: "var(--border)",
                        border: "1px solid var(--border)",
                        borderRadius: "16px",
                        overflow: "hidden",
                    }}
                >
                    {VISION_NAME_PARTS.map(part => (
                        <div
                            key={part.word}
                            className="flex flex-col gap-4 p-7 sm:p-8"
                            style={{ background: "var(--surface)" }}
                        >
                            <p
                                className="font-bold"
                                style={{
                                    fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                                    letterSpacing: "0.04em",
                                    lineHeight: 1,
                                    color: "var(--foreground)",
                                    fontFamily: "var(--font-geist-sans)",
                                }}
                            >
                                {part.word}
                            </p>
                            <p className="text-[14px] font-semibold" style={{ color: "var(--brand)" }}>
                                {part.meaning}
                            </p>
                            <p className="text-[13.5px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>
                                {part.body}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Name;