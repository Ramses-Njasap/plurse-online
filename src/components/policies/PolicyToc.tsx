// src/components/policies/PolicyToc.tsx
// "On this page": sticky list on desktop, collapsible on mobile.

import type { Clause } from "@/data/policies/types";

export default function PolicyToc({ clauses }: { clauses: Clause[] }) {
    const list = (
        <ol className="flex flex-col gap-0.5 list-none p-0 m-0">
            {clauses.map((c, i) => (
                <li key={c.title}>
                    <a
                        href={`#clause-${i + 1}`}
                        className="flex gap-2.5 py-1.5 text-[13px] leading-snug"
                        style={{ color: "var(--text-muted)", textDecoration: "none" }}
                    >
                        <span style={{ fontFamily: "var(--font-geist-mono)", color: "var(--text-subtle)", minWidth: "18px" }}>
                            {i + 1}
                        </span>
                        <span>{c.title}</span>
                    </a>
                </li>
            ))}
        </ol>
    );

    return (
        <>
            <details
                className="lg:hidden rounded-xl px-4 py-3 mb-8"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
                <summary className="text-[13.5px] font-semibold cursor-pointer" style={{ color: "var(--foreground)" }}>
                    On this page
                </summary>
                <div className="mt-3">{list}</div>
            </details>

            <nav aria-label="On this page" className="hidden lg:block lg:sticky lg:top-24 self-start">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase mb-3" style={{ color: "var(--text-subtle)" }}>
                    On this page
                </p>
                {list}
            </nav>
        </>
    );
}