// src/components/solution-pages/visuals/primitives.tsx
// Building blocks for the illustrative panels. Everything is drawn in code:
// no stock photos, no external requests, and each panel is labelled as sample data.

import type { ReactNode } from "react";

/** Soft, brand-tinted stage the panels sit on. */
export function VisualFrame({ children }: { children: ReactNode }) {
    return (
        <div
            className="relative rounded-2xl p-4 sm:p-6"
            style={{
                background:
                    "linear-gradient(145deg, rgba(59,130,246,0.07) 0%, rgba(59,130,246,0) 55%), var(--surface-muted)",
                border: "1px solid var(--border)",
                boxShadow: "0 24px 64px rgba(15,23,42,0.08)",
            }}
        >
            {children}
        </div>
    );
}

export function SampleChip({ label = "Sample data" }: { label?: string }) {
    return (
        <span
            className="text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap"
            style={{
                background: "var(--brand-light)",
                color: "var(--brand)",
                border: "1px solid rgba(59,130,246,0.18)",
            }}
        >
            {label}
        </span>
    );
}

export function PanelFrame({
    title,
    tag = "Sample data",
    children,
}: {
    title: string;
    tag?: string | null;
    children: ReactNode;
}) {
    return (
        <div
            className="rounded-xl overflow-hidden"
            style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
            }}
        >
            <div
                className="flex items-center justify-between gap-3 px-4 py-3"
                style={{ borderBottom: "1px solid var(--border)" }}
            >
                <p className="text-[12.5px] font-semibold" style={{ color: "var(--foreground)" }}>
                    {title}
                </p>
                {tag && <SampleChip label={tag} />}
            </div>
            <div className="p-4">{children}</div>
        </div>
    );
}

export function Kpi({
    label,
    value,
    note,
    accent,
}: {
    label: string;
    value: string;
    note?: string;
    accent?: boolean;
}) {
    return (
        <div
            className="rounded-lg px-3 py-2.5"
            style={{
                background: accent ? "var(--brand-light)" : "var(--surface-muted)",
                border: `1px solid ${accent ? "rgba(59,130,246,0.2)" : "var(--border)"}`,
            }}
        >
            <p className="text-[10.5px]" style={{ color: "var(--text-muted)" }}>{label}</p>
            <p
                className="text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] leading-tight mt-0.5"
                style={{ color: accent ? "var(--brand)" : "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
            >
                {value}
            </p>
            {note && <p className="text-[10px] mt-0.5" style={{ color: "var(--text-subtle)" }}>{note}</p>}
        </div>
    );
}

/** Horizontal progress bar. `value` is 0 to 100. */
export function Meter({ value, tone = "brand" }: { value: number; tone?: "brand" | "soft" | "muted" }) {
    const bg =
        tone === "brand" ? "var(--brand)" : tone === "soft" ? "rgba(59,130,246,0.35)" : "var(--border-strong)";
    return (
        <div className="h-[6px] rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
            <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: bg }} />
        </div>
    );
}

export function Star({ filled = true, size = 12 }: { filled?: boolean; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
            <path
                d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"
                fill={filled ? "var(--brand)" : "var(--border-strong)"}
            />
        </svg>
    );
}

export function Stars({ count, size = 12 }: { count: number; size?: number }) {
    return (
        <span className="inline-flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map(i => <Star key={i} filled={i <= count} size={size} />)}
        </span>
    );
}

export function Toggle({ on }: { on: boolean }) {
    return (
        <span
            aria-hidden
            className="relative inline-block shrink-0 rounded-full"
            style={{ width: "34px", height: "20px", background: on ? "var(--brand)" : "var(--border-strong)" }}
        >
            <span
                className="absolute top-[2px] rounded-full bg-white"
                style={{ width: "16px", height: "16px", left: on ? "16px" : "2px", boxShadow: "0 1px 3px rgba(15,23,42,0.25)" }}
            />
        </span>
    );
}

/** A simple product illustration (a bottle), used wherever a product photo would be. */
export function ProductArt({ size = 64 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
            <rect x="22" y="4" width="20" height="9" rx="3" fill="var(--brand)" />
            <path
                d="M24 13h16l5 10v31a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V23l5-10z"
                fill="rgba(59,130,246,0.16)" stroke="var(--brand)" strokeWidth="2" strokeLinejoin="round"
            />
            <rect x="24" y="30" width="16" height="14" rx="2" fill="#ffffff" stroke="var(--brand)" strokeWidth="1.5" />
            <path d="M27 35h10M27 39h6" stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

/** A generic sponsored-post preview. No platform logos or branding are imitated. */
export function AdCard({
    platform,
    headline = "Fresh stock in this week",
    compact = false,
}: {
    platform: string;
    headline?: string;
    compact?: boolean;
}) {
    return (
        <div
            className="rounded-lg overflow-hidden flex flex-col"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
            <div className="flex items-center gap-2 px-2.5 py-2">
                <span
                    className="flex items-center justify-center rounded-full text-white text-[9px] font-bold shrink-0"
                    style={{ width: "20px", height: "20px", background: "var(--brand)" }}
                >
                    P
                </span>
                <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-semibold truncate" style={{ color: "var(--foreground)" }}>
                        {compact ? platform : "Your Business"}
                    </p>
                    <p className="text-[9px] truncate" style={{ color: "var(--text-subtle)" }}>
                        {compact ? "Sponsored" : `Sponsored · ${platform}`}
                    </p>
                </div>
            </div>
            <div
                className="flex items-center justify-center"
                style={{
                    aspectRatio: "1 / 1",
                    background: "linear-gradient(145deg, rgba(59,130,246,0.14), rgba(59,130,246,0.04))",
                }}
            >
                <ProductArt size={compact ? 50 : 72} />
            </div>
            <div className="px-2.5 py-2.5 flex flex-col gap-2">
                <p className={`${compact ? "text-[10.5px]" : "text-[12px]"} font-medium leading-snug`} style={{ color: "var(--foreground)" }}>
                    {headline}
                </p>
                <span
                    className="text-[10px] font-semibold text-center px-2 py-1 rounded-md text-white"
                    style={{ background: "var(--brand)" }}
                >
                    Shop now
                </span>
            </div>
        </div>
    );
}