// src/components/solutions/overview/OverviewCTA.tsx
// Closing call to action: honest about what is live and what is coming.

import Link from "next/link";

export default function OverviewCTA() {
    return (
        <section
            className="relative z-10 overflow-hidden px-5 sm:px-8 py-28 sm:py-36 text-center"
            style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
            {/* soft glow */}
            <div
                aria-hidden
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                    width: "min(90vw, 760px)",
                    height: "min(90vw, 760px)",
                    background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(59,130,246,0) 65%)",
                }}
            />

            <div className="relative max-w-3xl mx-auto flex flex-col items-center">
                <div
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 select-none"
                    style={{ background: "var(--brand-light)", border: "1px solid rgba(59,130,246,0.2)" }}
                >
                    <span className="block w-3 h-[1.5px] rounded-full" style={{ background: "var(--brand)" }} />
                    <span className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: "var(--brand)" }}>
                        Start today
                    </span>
                </div>

                <h2
                    className="font-bold tracking-[-0.035em] leading-[1.08] mb-6"
                    style={{ fontSize: "clamp(2.1rem, 5vw, 3.6rem)", color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                >
                    Start with the software.
                    <br />
                    <span style={{ color: "var(--brand)" }}>Grow into the rest.</span>
                </h2>

                <p className="text-[16px] sm:text-[17px] leading-[1.8] mb-10" style={{ color: "var(--text-muted)", maxWidth: "520px" }}>
                    The software is ready today. Learning, planning, assessment, networking and funding are being built
                    step by step, and we want to hear what you need first.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
                    <Link
                        href="/signup"
                        className="btn-primary"
                        style={{ fontSize: "15.5px", padding: "0.8rem 1.9rem", borderRadius: "0.625rem", boxShadow: "0 2px 16px var(--brand-ring)" }}
                    >
                        Get started
                    </Link>
                    <Link
                        href="/contact"
                        className="btn-ghost"
                        style={{ fontSize: "15.5px", padding: "0.8rem 1.9rem", borderRadius: "0.625rem", border: "1px solid var(--border-strong)", color: "var(--foreground)" }}
                    >
                        Tell us what you need
                    </Link>
                </div>
            </div>
        </section>
    );
}