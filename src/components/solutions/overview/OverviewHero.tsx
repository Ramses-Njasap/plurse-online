// src/components/solutions/overview/OverviewHero.tsx
// Hero: the six solution areas in orbit around Plurse.
// A filled node = available now. A dashed node = on the way.

import Link from "next/link";
import { SOLUTION_CATEGORIES } from "@/data/nav/solutions";
import { CategoryGlyph } from "./Icons";

const NAVBAR_H = 68;
const RADIUS = 40; // percent of the orbit box

const nodes = SOLUTION_CATEGORIES.map((category, i) => {
    const a = ((-90 + i * (360 / SOLUTION_CATEGORIES.length)) * Math.PI) / 180;
    return { category, left: 50 + RADIUS * Math.cos(a), top: 50 + RADIUS * Math.sin(a) };
});

const sparks = [
    { left: 8, top: 36 }, { left: 90, top: 28 }, { left: 74, top: 90 },
    { left: 20, top: 82 }, { left: 52, top: 3 },
];

export default function OverviewHero() {
    return (
        <section
            className="relative z-10 overflow-hidden px-5 sm:px-8"
            style={{ minHeight: `calc(100vh - ${NAVBAR_H}px)`, display: "flex", alignItems: "center" }}
        >
            <div className="max-w-6xl mx-auto w-full grid gap-10 lg:gap-8 items-center lg:grid-cols-[1.05fr_1fr] py-14 sm:py-20">
                {/* ── Text ── */}
                <div className="flex flex-col items-start">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 select-none"
                        style={{ background: "var(--brand-light)", border: "1px solid rgba(59,130,246,0.2)" }}
                    >
                        <span className="block w-3 h-[1.5px] rounded-full" style={{ background: "var(--brand)" }} />
                        <span className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: "var(--brand)" }}>
                            {SOLUTION_CATEGORIES.length} solution areas
                        </span>
                    </div>

                    <h1
                        className="font-bold tracking-[-0.035em] leading-[1.06] mb-6"
                        style={{
                            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                            color: "var(--foreground)",
                            fontFamily: "var(--font-geist-sans)",
                        }}
                    >
                        One platform.
                        <br />
                        <span style={{ color: "var(--brand)" }}>Six ways to grow.</span>
                    </h1>

                    <p
                        className="text-[16px] sm:text-[17.5px] leading-[1.8] mb-9"
                        style={{ color: "var(--text-muted)", maxWidth: "520px" }}
                    >
                        Plurse started as software. It is growing into everything a business needs: tools to run it,
                        knowledge to improve it, support to expand it, and a path to capital when it is ready.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 mb-8">
                        <Link
                            href="#software"
                            className="btn-primary"
                            style={{ fontSize: "15px", padding: "0.75rem 1.6rem", borderRadius: "0.625rem", boxShadow: "0 2px 16px var(--brand-ring)" }}
                        >
                            Explore the solutions
                        </Link>
                        <Link
                            href="#for-you"
                            className="btn-ghost"
                            style={{ fontSize: "15px", padding: "0.75rem 1.6rem", borderRadius: "0.625rem", border: "1px solid var(--border-strong)", color: "var(--foreground)" }}
                        >
                            Find your place
                        </Link>
                    </div>

                    {/* Legend */}
                    <div className="flex items-center gap-6 text-[12.5px]" style={{ color: "var(--text-muted)" }}>
                        <span className="flex items-center gap-2">
                            <span className="block rounded-full" style={{ width: "12px", height: "12px", background: "var(--brand)" }} />
                            Available now
                        </span>
                        <span className="flex items-center gap-2">
                            <span className="block rounded-full" style={{ width: "12px", height: "12px", border: "1.5px dashed var(--text-subtle)" }} />
                            Coming soon
                        </span>
                    </div>
                </div>

                {/* ── Orbit ── */}
                <div className="relative mx-auto" style={{ width: "min(84vw, 440px)", aspectRatio: "1 / 1" }} aria-hidden>
                    {/* rings */}
                    <div className="absolute rounded-full" style={{ inset: "0%", border: "1px solid var(--border)" }} />
                    <div className="absolute rounded-full" style={{ inset: "10%", border: "1.5px dashed var(--border-strong)" }} />
                    <div className="absolute rounded-full" style={{ inset: "24%", border: "1px solid var(--border)", background: "radial-gradient(circle, rgba(59,130,246,0.1), rgba(59,130,246,0) 70%)" }} />

                    {/* drifting sparks */}
                    <div className="pl-spin-rev absolute inset-0">
                        {sparks.map((s, i) => (
                            <span
                                key={i}
                                className="absolute block rounded-full"
                                style={{
                                    left: `${s.left}%`,
                                    top: `${s.top}%`,
                                    width: i % 2 ? "6px" : "9px",
                                    height: i % 2 ? "6px" : "9px",
                                    background: i % 2 ? "rgba(59,130,246,0.35)" : "rgba(59,130,246,0.6)",
                                }}
                            />
                        ))}
                    </div>

                    {/* the six solution areas */}
                    <div className="pl-spin absolute inset-0">
                        {nodes.map(({ category, left, top }) => {
                            const soon = Boolean(category.comingSoon);
                            return (
                                <div
                                    key={category.id}
                                    className="absolute"
                                    style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
                                >
                                    <div className="pl-spin-rev flex flex-col items-center gap-1.5">
                                        <span
                                            className="flex items-center justify-center rounded-full"
                                            style={{
                                                width: "clamp(44px, 12vw, 58px)",
                                                height: "clamp(44px, 12vw, 58px)",
                                                background: soon ? "var(--surface)" : "var(--brand)",
                                                color: soon ? "var(--text-muted)" : "#ffffff",
                                                border: soon ? "1.5px dashed var(--text-subtle)" : "1.5px solid var(--brand)",
                                                boxShadow: soon ? "none" : "0 0 0 8px rgba(59,130,246,0.16), 0 12px 28px rgba(59,130,246,0.35)",
                                            }}
                                        >
                                            <CategoryGlyph name={category.icon} size={22} />
                                        </span>
                                        <span
                                            className="text-[10.5px] sm:text-[11px] font-semibold text-center leading-tight"
                                            style={{ color: soon ? "var(--text-muted)" : "var(--foreground)", maxWidth: "84px" }}
                                        >
                                            {category.name}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* centre */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span
                            className="pl-pulse flex items-center justify-center rounded-[22px] text-white font-bold select-none"
                            style={{
                                width: "clamp(64px, 18vw, 88px)",
                                height: "clamp(64px, 18vw, 88px)",
                                fontSize: "clamp(1.6rem, 5vw, 2.25rem)",
                                background: "linear-gradient(145deg, var(--brand), #2563eb)",
                                boxShadow: "0 0 0 10px rgba(59,130,246,0.12), 0 18px 44px rgba(37,99,235,0.4)",
                                fontFamily: "var(--font-geist-sans)",
                            }}
                        >
                            P
                        </span>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes pl-spin     { to { transform: rotate(360deg); } }
                @keyframes pl-spin-rev { to { transform: rotate(-360deg); } }
                @keyframes pl-pulse    { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
                .pl-spin     { animation: pl-spin 90s linear infinite; }
                .pl-spin-rev { animation: pl-spin-rev 90s linear infinite; }
                .pl-pulse    { animation: pl-pulse 4.5s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .pl-spin, .pl-spin-rev, .pl-pulse { animation: none; }
                }
            `}</style>
        </section>
    );
}