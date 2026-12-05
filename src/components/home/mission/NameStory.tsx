// src/components/home/mission/NameStory.tsx
// Where the name comes from: PURSE + PULSE + PLUS. Words only, no paragraphs.

import { Fragment } from "react";
import { NAME_PARTS } from "@/data/home/mission";

export default function NameStory() {
    return (
        <section className="relative z-10 px-5 sm:px-8 pb-24 sm:pb-32">
            <div className="max-w-6xl mx-auto">

                {/* ── Header ── */}
                <div className="text-center mb-12">
                    <p
                        className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-5"
                        style={{ color: "var(--brand)" }}
                    >
                        The name
                    </p>
                    <h2
                        className="text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.15]"
                        style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                    >
                        Three ideas.
                        <span style={{ color: "var(--brand)" }}> One name.</span>
                    </h2>
                </div>

                {/* ── Purse + Pulse + Plus ── */}
                <div
                    className="flex flex-col md:flex-row md:items-stretch gap-2 md:gap-0 mx-auto"
                    style={{ maxWidth: "760px" }}
                >
                    {NAME_PARTS.map((part, i) => (
                        <Fragment key={part.word}>
                            {i > 0 && (
                                <span
                                    aria-hidden
                                    className="flex items-center justify-center self-center md:px-5 text-[24px] font-light leading-none"
                                    style={{ color: "var(--text-subtle)" }}
                                >
                                    +
                                </span>
                            )}
                            <div
                                className="flex-1 flex flex-col items-center gap-2 py-6 px-5 rounded-2xl text-center"
                                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                            >
                                <h3
                                    className="text-[1.5rem] font-bold tracking-[0.06em] leading-none"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    {part.word}
                                </h3>
                                <p className="text-[13.5px] font-semibold" style={{ color: "var(--brand)" }}>
                                    {part.meaning}
                                </p>
                            </div>
                        </Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
}