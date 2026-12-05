// src/components/home/platform/MockupFrame.tsx

"use client";

// ── Config ────────────────────────────────────────────────────────────────────
// Put a real screenshot in /public/screenshots/ and set its path here,
// e.g. "/screenshots/dashboard.png". While this is empty, a coded
// "sample data" preview is shown instead (no stock video, no external requests).
const PREVIEW_IMAGE = "";
const PREVIEW_ALT = "Plurse dashboard showing stock, cashflow and sales";

// ── GridIcon ──────────────────────────────────────────────────────────────────
const GridIcon = () => (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
        <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" />
        <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.75" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.75" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5" />
    </svg>
);

// ── Sample data for the coded preview ─────────────────────────────────────────
const KPIS = [
    { label: "Stock value", value: "4.82M", note: "3 locations" },
    { label: "Cash in", value: "1.26M", note: "this week" },
    { label: "Cash out", value: "840K", note: "this week" },
    { label: "Low stock", value: "7", note: "items to reorder" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CASH_IN = [42, 55, 38, 64, 72, 90, 58];
const CASH_OUT = [30, 34, 28, 41, 39, 52, 36];

const LOW_STOCK = [
    { name: "Cooking oil 5L", left: 4, max: 40 },
    { name: "Phone chargers", left: 6, max: 30 },
    { name: "Bottled water 1.5L", left: 9, max: 60 },
];

const CARD_STYLE = {
    background: "var(--surface)",
    border: "1px solid var(--border)",
} as const;

function DashboardPreview() {
    const groupW = 300 / DAYS.length;

    return (
        <div
            className="absolute inset-0 flex"
            style={{ background: "var(--surface-muted)" }}
            role="img"
            aria-label="Sample preview of the Plurse dashboard"
        >
            {/* Sidebar */}
            <div
                className="hidden sm:flex flex-col items-center gap-3 py-4 shrink-0"
                style={{ width: "52px", background: "var(--surface)", borderRight: "1px solid var(--border)" }}
            >
                <span
                    className="flex items-center justify-center w-7 h-7 rounded-md text-white text-[12px] font-bold"
                    style={{ background: "var(--brand)" }}
                >
                    P
                </span>
                <div className="flex flex-col gap-2 mt-2">
                    {[0, 1, 2, 3].map(i => (
                        <span
                            key={i}
                            className="block w-7 h-7 rounded-md"
                            style={{
                                background: i === 0 ? "var(--brand-light)" : "transparent",
                                border: `1px solid ${i === 0 ? "rgba(59,130,246,0.25)" : "var(--border)"}`,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Main */}
            <div className="flex-1 min-w-0 flex flex-col gap-3 p-3 sm:p-5">
                <div className="flex items-center gap-2.5">
                    <span className="text-[13px] sm:text-[15px] font-semibold" style={{ color: "var(--foreground)" }}>
                        Overview
                    </span>
                    <span
                        className="text-[10px] px-2 py-0.5 rounded-full"
                        style={{
                            background: "var(--brand-light)",
                            color: "var(--brand)",
                            border: "1px solid rgba(59,130,246,0.18)",
                        }}
                    >
                        Sample data
                    </span>
                </div>

                {/* KPI row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                    {KPIS.map((k, i) => (
                        <div
                            key={k.label}
                            className={`rounded-lg px-3 py-2.5 sm:py-3 ${i > 1 ? "hidden sm:block" : ""}`}
                            style={CARD_STYLE}
                        >
                            <p className="text-[10px] sm:text-[11px]" style={{ color: "var(--text-muted)" }}>{k.label}</p>
                            <p
                                className="text-[17px] sm:text-[22px] font-bold tracking-[-0.02em] leading-tight mt-0.5"
                                style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                            >
                                {k.value}
                            </p>
                            <p className="text-[10px]" style={{ color: "var(--text-subtle)" }}>{k.note}</p>
                        </div>
                    ))}
                </div>

                {/* Chart + low stock */}
                <div className="grid flex-1 min-h-0 gap-2 sm:gap-3 sm:grid-cols-[1.6fr_1fr]">
                    <div className="rounded-lg p-3 min-h-0 flex flex-col" style={CARD_STYLE}>
                        <div className="flex items-center justify-between mb-1">
                            <p className="text-[11px] font-semibold" style={{ color: "var(--foreground)" }}>Cash in vs out</p>
                            <div className="flex items-center gap-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
                                <span className="flex items-center gap-1">
                                    <span className="block w-2 h-2 rounded-sm" style={{ background: "var(--brand)" }} />In
                                </span>
                                <span className="flex items-center gap-1">
                                    <span className="block w-2 h-2 rounded-sm" style={{ background: "rgba(59,130,246,0.3)" }} />Out
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 min-h-0">
                            <svg viewBox="0 0 300 120" className="w-full h-full" aria-hidden>
                                <line x1="0" y1="100.5" x2="300" y2="100.5" stroke="var(--border)" />
                                {DAYS.map((d, i) => {
                                    const x = i * groupW + groupW / 2;
                                    return (
                                        <g key={d}>
                                            <rect x={x - 13} y={100 - CASH_IN[i]} width={12} height={CASH_IN[i]} rx={2.5} fill="var(--brand)" />
                                            <rect x={x + 1} y={100 - CASH_OUT[i]} width={12} height={CASH_OUT[i]} rx={2.5} fill="rgba(59,130,246,0.3)" />
                                            <text x={x} y={114} textAnchor="middle" fontSize="9" fill="var(--text-subtle)">{d}</text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>
                    </div>

                    <div className="hidden sm:flex flex-col rounded-lg p-3" style={CARD_STYLE}>
                        <p className="text-[11px] font-semibold mb-3" style={{ color: "var(--foreground)" }}>Low stock</p>
                        <div className="flex flex-col gap-3.5">
                            {LOW_STOCK.map(item => (
                                <div key={item.name}>
                                    <div className="flex items-center justify-between text-[11px] mb-1.5">
                                        <span style={{ color: "var(--foreground)" }}>{item.name}</span>
                                        <span style={{ color: "var(--text-subtle)" }}>{item.left} left</span>
                                    </div>
                                    <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                                        <div
                                            className="h-full rounded-full"
                                            style={{ width: `${(item.left / item.max) * 100}%`, background: "var(--brand)" }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

interface Props {
    onGalleryOpen: () => void;
}

export default function MockupFrame({ onGalleryOpen }: Props) {
    return (
        <div
            className="relative mx-auto rounded-2xl overflow-visible"
            style={{
                maxWidth: "960px",
                boxShadow:
                    "0 32px 80px rgba(15,23,42,0.13), 0 8px 24px rgba(59,130,246,0.07)",
            }}
        >
            {/* ── Browser chrome bar ── */}
            <div
                className="flex items-center px-4 rounded-t-2xl"
                style={{
                    height: "40px",
                    background: "#f1f5f9",
                    border: "1px solid var(--border)",
                    borderBottom: "none",
                }}
            >
                <div className="flex items-center gap-[6px]">
                    <span className="w-[11px] h-[11px] rounded-full" style={{ background: "#fc5c57" }} />
                    <span className="w-[11px] h-[11px] rounded-full" style={{ background: "#fdbc2c" }} />
                    <span className="w-[11px] h-[11px] rounded-full" style={{ background: "#33c748" }} />
                </div>

                <div
                    className="flex items-center gap-1.5 px-3 mx-auto rounded-md"
                    style={{
                        height: "24px",
                        background: "#e2e8f0",
                        width: "clamp(160px, 30%, 300px)",
                    }}
                >
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.45, flexShrink: 0 }} aria-hidden>
                        <circle cx="8" cy="8" r="5.5" stroke="#64748b" strokeWidth="1.5" />
                        <path d="M8 5v2.5L9.5 9" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    <span
                        className="text-[10px] truncate"
                        style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
                    >
                        https://plurse.com
                    </span>
                </div>
            </div>

            {/* ── Preview area ── */}
            <div
                className="relative overflow-hidden rounded-b-2xl aspect-[4/3] sm:aspect-video"
                style={{
                    background: "var(--surface-muted)",
                    border: "1px solid var(--border)",
                    borderTop: "none",
                }}
            >
                {PREVIEW_IMAGE ? (
                    <img
                        src={PREVIEW_IMAGE}
                        alt={PREVIEW_ALT}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                ) : (
                    <DashboardPreview />
                )}

                {/* ── Gallery trigger button — top right edge ── */}
                <button
                    onClick={onGalleryOpen}
                    aria-label="Open screenshot gallery"
                    className="absolute flex items-center gap-2"
                    style={{
                        top: "14px",
                        right: "14px",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        background: "rgba(15,23,42,0.55)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        border: "1px solid rgba(255,255,255,0.14)",
                        color: "white",
                        fontSize: "12px",
                        fontWeight: 500,
                        fontFamily: "var(--font-geist-sans)",
                        cursor: "pointer",
                        letterSpacing: "0.01em",
                        transition: "background 180ms ease, transform 120ms ease",
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.background = "rgba(59,130,246,0.72)";
                        e.currentTarget.style.transform = "scale(1.04)";
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.background = "rgba(15,23,42,0.55)";
                        e.currentTarget.style.transform = "scale(1)";
                    }}
                >
                    <GridIcon />
                    Gallery
                </button>
            </div>
        </div>
    );
}