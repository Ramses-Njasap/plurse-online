// src/components/solution-pages/visuals/MarketingVisuals.tsx

import { PanelFrame, Kpi, Meter, SampleChip, ProductArt, AdCard } from "./primitives";

// ── One product, every platform (hero) ───────────────────────────────────────
export function PlacementsVisual() {
    return (
        <PanelFrame title="One product. Every platform." tag="Illustration">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <AdCard platform="Facebook" compact />
                <AdCard platform="Instagram" compact />
                <AdCard platform="On the web" compact />
            </div>
        </PanelFrame>
    );
}

// ── From product to ad ───────────────────────────────────────────────────────
export function CreatorVisual() {
    return (
        <PanelFrame title="From product to ad" tag="Illustration">
            <div className="grid gap-3 items-center sm:grid-cols-[1fr_auto_1fr]">
                {/* The product, as it already exists in Plurse */}
                <div
                    className="rounded-lg p-4 flex flex-col items-center text-center gap-2"
                    style={{ background: "var(--surface-muted)", border: "1px solid var(--border)" }}
                >
                    <p className="text-[10px] font-bold tracking-[0.12em] uppercase" style={{ color: "var(--text-subtle)" }}>
                        In Plurse
                    </p>
                    <ProductArt size={68} />
                    <p className="text-[12.5px] font-semibold" style={{ color: "var(--foreground)" }}>Cooking oil 5L</p>
                    <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>Photo · name · price</p>
                </div>

                {/* Arrow */}
                <span
                    aria-hidden
                    className="flex items-center justify-center rounded-full justify-self-center rotate-90 sm:rotate-0"
                    style={{ width: "30px", height: "30px", background: "var(--brand)", color: "#fff" }}
                >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>

                {/* The ad Plurse creates */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] font-bold tracking-[0.12em] uppercase" style={{ color: "var(--text-subtle)" }}>
                            Your ad
                        </p>
                        <SampleChip label="Created for you" />
                    </div>
                    <AdCard platform="Facebook" headline="Pure cooking oil for every kitchen" />
                </div>
            </div>
        </PanelFrame>
    );
}

// ── Spend vs sales per channel ───────────────────────────────────────────────
const CHANNELS = [
    { name: "Facebook", spend: 55, sales: 64 },
    { name: "Instagram", spend: 35, sales: 72, best: true },
    { name: "On the web", spend: 40, sales: 38 },
    { name: "Referrals", spend: 8, sales: 58 },
];

export function ChannelsVisual() {
    return (
        <PanelFrame title="Channels · Spend vs sales">
            <div className="flex items-center gap-4 text-[11px] mb-4" style={{ color: "var(--text-muted)" }}>
                <span className="flex items-center gap-1.5">
                    <span className="block w-2.5 h-2.5 rounded-sm" style={{ background: "var(--border-strong)" }} />Spend
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="block w-2.5 h-2.5 rounded-sm" style={{ background: "var(--brand)" }} />Sales
                </span>
            </div>
            <div className="flex flex-col gap-4">
                {CHANNELS.map(c => (
                    <div key={c.name}>
                        <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[12.5px] font-medium" style={{ color: "var(--foreground)" }}>{c.name}</span>
                            {c.best && (
                                <span
                                    className="text-[9.5px] font-bold tracking-[0.08em] uppercase px-2 py-[3px] rounded-full"
                                    style={{ background: "var(--brand-light)", color: "var(--brand)", border: "1px solid rgba(59,130,246,0.2)" }}
                                >
                                    Best return
                                </span>
                            )}
                        </div>
                        <div className="flex flex-col gap-1">
                            <Meter value={c.spend} tone="muted" />
                            <Meter value={c.sales} />
                        </div>
                    </div>
                ))}
            </div>
        </PanelFrame>
    );
}

// ── Customers by source (donut) — not used on the page right now ─────────────
const SOURCES = [
    { label: "Referrals", pct: 38, color: "var(--brand)" },
    { label: "Social media", pct: 27, color: "rgba(59,130,246,0.55)" },
    { label: "Walk-in", pct: 21, color: "rgba(59,130,246,0.28)" },
    { label: "Other", pct: 14, color: "var(--border-strong)" },
];
const R = 36;
const CIRC = 2 * Math.PI * R;

export function SourcesVisual() {
    let offset = 0;
    return (
        <PanelFrame title="Customers by source">
            <div className="flex flex-col sm:flex-row items-center gap-6">
                <svg viewBox="0 0 100 100" className="shrink-0" width="150" height="150" role="img" aria-label="Sample donut chart of customers by source">
                    <circle cx="50" cy="50" r={R} fill="none" stroke="var(--border)" strokeWidth="14" />
                    {SOURCES.map(s => {
                        const len = (s.pct / 100) * CIRC;
                        const el = (
                            <circle
                                key={s.label}
                                cx="50" cy="50" r={R}
                                fill="none"
                                stroke={s.color}
                                strokeWidth="14"
                                strokeDasharray={`${len} ${CIRC - len}`}
                                strokeDashoffset={-offset}
                                transform="rotate(-90 50 50)"
                            />
                        );
                        offset += len;
                        return el;
                    })}
                </svg>
                <ul className="flex-1 w-full flex flex-col gap-2.5 list-none p-0 m-0">
                    {SOURCES.map(s => (
                        <li key={s.label} className="flex items-center justify-between gap-3 text-[12.5px]">
                            <span className="flex items-center gap-2" style={{ color: "var(--foreground)" }}>
                                <span className="block w-2.5 h-2.5 rounded-sm" style={{ background: s.color }} />
                                {s.label}
                            </span>
                            <span className="font-semibold" style={{ color: "var(--text-muted)" }}>{s.pct}%</span>
                        </li>
                    ))}
                </ul>
            </div>
        </PanelFrame>
    );
}

// ── A promotion and its result — not used on the page right now ──────────────
export function CampaignVisual() {
    return (
        <PanelFrame title="Weekend offer">
            <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase mb-2" style={{ color: "var(--text-subtle)" }}>Audience</p>
            <span
                className="inline-block text-[12px] font-medium px-3 py-1.5 rounded-full mb-4"
                style={{ color: "var(--foreground)", background: "var(--surface-muted)", border: "1px solid var(--border)" }}
            >
                Customers who bought in the last 30 days
            </span>
            <p className="text-[10.5px] font-bold tracking-[0.12em] uppercase mb-2" style={{ color: "var(--text-subtle)" }}>Message</p>
            <div
                className="text-[12.5px] leading-[1.6] px-4 py-3 mb-5"
                style={{
                    color: "var(--foreground)",
                    background: "var(--brand-light)",
                    border: "1px solid rgba(59,130,246,0.2)",
                    borderRadius: "14px 14px 14px 4px",
                }}
            >
                This weekend only: 10% off cooking oil. Show this message in store.
            </div>
            <div className="grid grid-cols-2 gap-3">
                <Kpi label="Sales from this offer" value="64" />
                <Kpi label="Repeat buyers" value="23" accent />
            </div>
        </PanelFrame>
    );
}