// src/components/solution-pages/visuals/VisibilityVisuals.tsx

import { PanelFrame, Meter, Stars } from "./primitives";

// ── How a customer sees the listing ──────────────────────────────────────────
export function ListingVisual() {
    return (
        <PanelFrame title="How customers see you" tag="Illustration">
            {/* Stylised map */}
            <div className="rounded-lg overflow-hidden mb-4" style={{ border: "1px solid var(--border)" }}>
                <svg viewBox="0 0 320 150" className="block w-full h-auto" role="img" aria-label="Illustration of a map with a business pin">
                    <rect width="320" height="150" fill="#e8eef6" />
                    <rect x="10" y="10" width="88" height="42" rx="5" fill="#f4f7fb" />
                    <rect x="122" y="10" width="86" height="42" rx="5" fill="#d9efe3" />
                    <rect x="232" y="10" width="78" height="42" rx="5" fill="#f4f7fb" />
                    <rect x="10" y="74" width="88" height="30" rx="5" fill="#f4f7fb" />
                    <rect x="232" y="74" width="78" height="30" rx="5" fill="#f4f7fb" />
                    <rect x="10" y="124" width="88" height="20" rx="5" fill="#f4f7fb" />
                    <rect x="122" y="124" width="86" height="20" rx="5" fill="#f4f7fb" />
                    <rect x="232" y="124" width="78" height="20" rx="5" fill="#f4f7fb" />
                    <path d="M0 62 H320 M110 0 V150 M220 0 V150 M0 114 H320" stroke="#ffffff" strokeWidth="9" fill="none" />
                    <path d="M0 150 L320 28" stroke="#ffffff" strokeWidth="6" fill="none" />
                    <circle cx="165" cy="84" r="16" fill="rgba(59,130,246,0.18)" />
                    <path d="M165 90c-10-12-16-19-16-27a16 16 0 0 1 32 0c0 8-6 15-16 27z" fill="var(--brand)" />
                    <circle cx="165" cy="63" r="5.5" fill="#ffffff" />
                </svg>
            </div>

            {/* Listing card */}
            <p className="text-[15px] font-bold tracking-[-0.01em]" style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}>
                Your Business Name
            </p>
            <div className="flex items-center gap-2 mt-1">
                <Stars count={4} />
                <span className="text-[11.5px]" style={{ color: "var(--text-muted)" }}>Shop · Open now</span>
            </div>
            <p className="text-[12px] mt-1.5" style={{ color: "var(--text-muted)" }}>
                12 Market Road · Closes 8:00 PM
            </p>
            <div className="flex gap-2 mt-3">
                <span className="text-[12px] font-semibold px-3.5 py-1.5 rounded-lg text-white" style={{ background: "var(--brand)" }}>Directions</span>
                <span className="text-[12px] font-semibold px-3.5 py-1.5 rounded-lg" style={{ color: "var(--foreground)", border: "1px solid var(--border-strong)" }}>Call</span>
                <span className="text-[12px] font-semibold px-3.5 py-1.5 rounded-lg" style={{ color: "var(--foreground)", border: "1px solid var(--border-strong)" }}>Website</span>
            </div>
        </PanelFrame>
    );
}

// ── Profile strength ─────────────────────────────────────────────────────────
const CHECKS = [
    { label: "Business name and category", done: true },
    { label: "Address and map pin", done: true },
    { label: "Opening hours", done: true },
    { label: "Phone number", done: true },
    { label: "Short description", done: true },
    { label: "Photos (3 of 10 added)", done: false },
    { label: "Products and services", done: false },
];

export function ProfileVisual() {
    const done = CHECKS.filter(c => c.done).length;
    return (
        <PanelFrame title="Profile strength">
            <div className="flex items-baseline justify-between mb-2">
                <p className="text-[12px]" style={{ color: "var(--text-muted)" }}>
                    <strong style={{ color: "var(--foreground)" }}>{done} of {CHECKS.length}</strong> complete
                </p>
            </div>
            <Meter value={(done / CHECKS.length) * 100} />
            <ul className="flex flex-col mt-4 list-none p-0 m-0">
                {CHECKS.map((c, i) => (
                    <li
                        key={c.label}
                        className="flex items-center gap-3 py-2.5"
                        style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)" }}
                    >
                        <span
                            className="flex items-center justify-center rounded-full shrink-0"
                            style={{
                                width: "18px",
                                height: "18px",
                                background: c.done ? "var(--brand)" : "transparent",
                                border: `1.5px solid ${c.done ? "var(--brand)" : "var(--border-strong)"}`,
                            }}
                        >
                            {c.done && (
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            )}
                        </span>
                        <span
                            className="text-[12.5px]"
                            style={{ color: c.done ? "var(--foreground)" : "var(--text-muted)", fontWeight: c.done ? 500 : 400 }}
                        >
                            {c.label}
                        </span>
                    </li>
                ))}
            </ul>
        </PanelFrame>
    );
}

// ── Reviews ──────────────────────────────────────────────────────────────────
const DISTRIBUTION = [
    { stars: 5, pct: 68 },
    { stars: 4, pct: 20 },
    { stars: 3, pct: 7 },
    { stars: 2, pct: 3 },
    { stars: 1, pct: 2 },
];

const REVIEWS = [
    { stars: 5, text: "Fast service and fair prices. I always find what I need.", replied: true },
    { stars: 4, text: "Good selection. Would love longer opening hours on Sundays.", replied: false },
];

export function ReviewsVisual() {
    return (
        <PanelFrame title="Reviews">
            <div className="flex items-center gap-5 mb-5">
                <div className="text-center shrink-0">
                    <p className="text-[34px] font-bold leading-none tracking-[-0.03em]" style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}>4.6</p>
                    <div className="mt-1.5 flex justify-center"><Stars count={5} size={11} /></div>
                    <p className="text-[10.5px] mt-1" style={{ color: "var(--text-subtle)" }}>Sample rating</p>
                </div>
                <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                    {DISTRIBUTION.map(d => (
                        <div key={d.stars} className="flex items-center gap-2">
                            <span className="text-[10.5px] w-2.5 text-right" style={{ color: "var(--text-muted)" }}>{d.stars}</span>
                            <div className="flex-1"><Meter value={d.pct} /></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-3">
                {REVIEWS.map(r => (
                    <div key={r.text} className="rounded-lg p-3" style={{ background: "var(--surface-muted)", border: "1px solid var(--border)" }}>
                        <Stars count={r.stars} size={11} />
                        <p className="text-[12.5px] leading-[1.6] mt-1.5" style={{ color: "var(--foreground)" }}>{r.text}</p>
                        <div className="mt-2">
                            {r.replied ? (
                                <span className="text-[11px]" style={{ color: "var(--text-subtle)" }}>You replied</span>
                            ) : (
                                <span
                                    className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-md"
                                    style={{ color: "var(--brand)", background: "var(--brand-light)", border: "1px solid rgba(59,130,246,0.2)" }}
                                >
                                    Reply
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </PanelFrame>
    );
}