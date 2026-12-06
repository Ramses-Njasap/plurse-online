// src/components/solution-pages/SolutionCTA.tsx
// Closing call to action for a solution page.

import type { SolutionContent } from "@/data/solutions/software/types";
import CtaButtons from "./CtaButtons";

export default function SolutionCTA({ content }: { content: SolutionContent }) {
    const { cta, status, footnote, paid } = content;

    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-24 sm:py-32 text-center"
            style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-3xl mx-auto flex flex-col items-center">
                <div
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full select-none mb-8"
                    style={{ background: "var(--brand-light)", border: "1px solid rgba(59,130,246,0.2)" }}
                >
                    <span className="block w-3 h-[1.5px] rounded-full" style={{ background: "var(--brand)" }} />
                    <span className="text-[11px] font-semibold tracking-[0.18em] uppercase" style={{ color: "var(--brand)" }}>
                        {status === "live" ? "Start today" : "Stay in the loop"}
                    </span>
                </div>

                <h2
                    className="font-bold tracking-[-0.03em] leading-[1.1] mb-5"
                    style={{
                        fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                        color: "var(--foreground)",
                        fontFamily: "var(--font-geist-sans)",
                    }}
                >
                    {cta.title}
                    <br />
                    <span style={{ color: "var(--brand)" }}>{cta.accent}</span>
                </h2>

                <p className="text-[16px] leading-[1.75] mb-9" style={{ color: "var(--text-muted)", maxWidth: "480px" }}>
                    {cta.body}
                </p>

                <CtaButtons status={status} center />

                {status === "live" && (
                    <p
                        className="text-[11.5px] mt-6"
                        style={{ color: "var(--text-subtle)", fontFamily: "var(--font-geist-mono)" }}
                    >
                        Windows · macOS · Linux
                    </p>
                )}

                {paid && (
                    <p className="text-[12.5px] leading-[1.6] mt-6" style={{ color: "var(--text-muted)", maxWidth: "420px" }}>
                        {paid.note}
                    </p>
                )}

                {footnote && (
                    <p className="text-[11.5px] leading-[1.6] mt-10" style={{ color: "var(--text-subtle)", maxWidth: "520px" }}>
                        {footnote}
                    </p>
                )}
            </div>
        </section>
    );
}