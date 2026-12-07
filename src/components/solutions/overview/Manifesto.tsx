// src/components/solutions/overview/Manifesto.tsx
// Why the solutions exist: three gaps, and which solutions close them.

import { SOLUTION_CATEGORIES } from "@/data/nav/solutions";
import { THEMES } from "@/data/solutions/overview";
import { CategoryGlyph } from "./Icons";

export default function Manifesto() {
    return (
        <section
            id="manifesto"
            className="relative z-10 px-5 sm:px-8 py-24 sm:py-32"
            style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
            <div className="max-w-6xl mx-auto">
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-6 text-center" style={{ color: "var(--brand)" }}>
                    Why these solutions
                </p>

                <h2
                    className="font-bold tracking-[-0.035em] leading-[1.12] text-center mx-auto"
                    style={{
                        fontSize: "clamp(1.9rem, 4.6vw, 3.4rem)",
                        color: "var(--foreground)",
                        fontFamily: "var(--font-geist-sans)",
                        maxWidth: "860px",
                    }}
                >
                    Good businesses rarely fail for lack of effort. They fail for lack of
                    <span style={{ color: "var(--brand)" }}> visibility, knowledge and access.</span>
                </h2>

                <p className="text-[16px] leading-[1.8] text-center mx-auto mt-6 mb-16" style={{ color: "var(--text-muted)", maxWidth: "560px" }}>
                    Plurse is built around those three gaps, and every solution below closes at least one of them.
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-px list-none p-0" style={{ background: "var(--border)", border: "1px solid var(--border)", borderRadius: "20px", overflow: "hidden" }}>
                    {THEMES.map((theme, i) => (
                        <li key={theme.title} className="flex flex-col gap-5 p-7 sm:p-9" style={{ background: "var(--background)" }}>
                            <span
                                className="font-bold"
                                style={{ fontSize: "clamp(2.25rem, 3.5vw, 3rem)", lineHeight: 1, letterSpacing: "-0.04em", color: "var(--brand)", fontFamily: "var(--font-geist-mono)" }}
                            >
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <p className="text-[20px] font-bold tracking-[-0.02em] mb-2" style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}>
                                    {theme.title}
                                </p>
                                <p className="text-[14.5px] leading-[1.7]" style={{ color: "var(--text-muted)" }}>{theme.body}</p>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {theme.categories.map(id => {
                                    const cat = SOLUTION_CATEGORIES.find(c => c.id === id);
                                    if (!cat) return null;
                                    return (
                                        <a
                                            key={id}
                                            href={`#${id}`}
                                            className="inline-flex items-center gap-2 text-[12.5px] font-medium rounded-full pl-2 pr-3.5 py-1.5 transition-colors hover:text-[var(--brand)]"
                                            style={{ color: "var(--foreground)", border: "1px solid var(--border-strong)", background: "var(--surface)", textDecoration: "none" }}
                                        >
                                            <span style={{ color: "var(--brand)" }}><CategoryGlyph name={cat.icon} size={14} /></span>
                                            {cat.name}
                                        </a>
                                    );
                                })}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}