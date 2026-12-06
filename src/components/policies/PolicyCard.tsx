// src/components/policies/PolicyCard.tsx
// One policy on the hub: title, summary, audience, link.

import Link from "next/link";
import type { Policy } from "@/data/policies/types";

export default function PolicyCard({ policy }: { policy: Policy }) {
    const future = policy.status === "future";

    return (
        <Link
            href={`/policies/${policy.slug}`}
            className="group flex h-full flex-col gap-3 p-6 rounded-2xl transition-shadow duration-200 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", textDecoration: "none" }}
        >
            <div className="flex flex-wrap items-center gap-2">
                <span
                    className="text-[10.5px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full"
                    style={{ background: "var(--brand-light)", color: "var(--brand)", border: "1px solid rgba(59,130,246,0.2)" }}
                >
                    {policy.audience}
                </span>
                {future && (
                    <span
                        className="text-[10.5px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full"
                        style={{ background: "var(--surface-muted)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                    >
                        Not yet in force
                    </span>
                )}
            </div>

            <h3
                className="text-[16.5px] font-bold tracking-[-0.01em] leading-snug"
                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
            >
                {policy.title}
            </h3>

            <p className="text-[13.5px] leading-[1.7] flex-1" style={{ color: "var(--text-muted)" }}>
                {policy.summary}
            </p>

            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: "var(--brand)" }}>
                Read policy
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
        </Link>
    );
}