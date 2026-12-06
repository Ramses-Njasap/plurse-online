// src/components/solution-pages/visuals/AnalyticsVisuals.tsx

import { PanelFrame, Kpi, Meter } from "./primitives";

// ── Overview dashboard ───────────────────────────────────────────────────────
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const REVENUE = [42, 55, 38, 64, 72, 90, 58];

export function DashboardVisual() {
    const max = Math.max(...REVENUE);
    return (
        <PanelFrame title="Overview · This week">
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
                <Kpi label="Revenue" value="1.26M" />
                <Kpi label="Costs" value="840K" />
                <Kpi label="Profit" value="420K" accent />
            </div>
            <div className="flex items-end gap-2 sm:gap-3">
                {REVENUE.map((v, i) => (
                    <div key={DAYS[i]} className="flex flex-col items-center gap-1.5 flex-1">
                        <div className="w-full flex items-end" style={{ height: "104px" }}>
                            <div
                                className="w-full rounded-md"
                                style={{
                                    height: `${(v / max) * 100}%`,
                                    background: i === 5 ? "var(--brand)" : "rgba(59,130,246,0.28)",
                                }}
                            />
                        </div>
                        <span className="text-[10px]" style={{ color: "var(--text-subtle)" }}>{DAYS[i]}</span>
                    </div>
                ))}
            </div>
        </PanelFrame>
    );
}

// ── Two periods compared ─────────────────────────────────────────────────────
const THIS_PERIOD = [30, 38, 34, 48, 56, 52, 66];
const LAST_PERIOD = [26, 28, 32, 30, 38, 40, 44];
const W = 300, H = 120, PAD = 10, MAX = 80;

const toPoints = (vals: number[]) =>
    vals
        .map((v, i) => {
            const x = PAD + (i * (W - PAD * 2)) / (vals.length - 1);
            const y = H - PAD - (v / MAX) * (H - PAD * 2);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");

export function PeriodVisual() {
    const thisPts = toPoints(THIS_PERIOD);
    const lastPts = toPoints(LAST_PERIOD);
    const area = `${PAD},${H - PAD} ${thisPts} ${W - PAD},${H - PAD}`;
    const lastX = W - PAD;
    const lastY = H - PAD - (THIS_PERIOD[THIS_PERIOD.length - 1] / MAX) * (H - PAD * 2);

    return (
        <PanelFrame title="Sales · This month vs last month">
            <div className="flex items-center gap-4 text-[11px] mb-3" style={{ color: "var(--text-muted)" }}>
                <span className="flex items-center gap-1.5">
                    <span className="block w-3 h-[3px] rounded-full" style={{ background: "var(--brand)" }} />This month
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="block w-3 h-[3px] rounded-full" style={{ background: "var(--border-strong)" }} />Last month
                </span>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Sample line chart comparing two months of sales">
                {[0.25, 0.5, 0.75].map(f => (
                    <line key={f} x1={PAD} x2={W - PAD} y1={H - PAD - f * (H - PAD * 2)} y2={H - PAD - f * (H - PAD * 2)} stroke="var(--border)" strokeDasharray="3 4" />
                ))}
                <line x1={PAD} x2={W - PAD} y1={H - PAD} y2={H - PAD} stroke="var(--border-strong)" />
                <polygon points={area} fill="rgba(59,130,246,0.08)" />
                <polyline points={lastPts} fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points={thisPts} fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={lastX} cy={lastY} r="4.5" fill="var(--brand)" />
                <circle cx={lastX} cy={lastY} r="8" fill="rgba(59,130,246,0.2)" />
            </svg>
        </PanelFrame>
    );
}

// ── Ranked products ──────────────────────────────────────────────────────────
const ITEMS = [
    { name: "Cooking oil 5L", sales: 92, margin: "18%" },
    { name: "Rice 25kg", sales: 78, margin: "12%" },
    { name: "Bottled water", sales: 64, margin: "22%" },
    { name: "Phone chargers", sales: 41, margin: "35%" },
];

export function RankedVisual() {
    return (
        <PanelFrame title="Products">
            <div className="flex items-center gap-2 mb-4">
                <span
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: "var(--brand-light)", color: "var(--brand)", border: "1px solid rgba(59,130,246,0.2)" }}
                >
                    Best sellers
                </span>
                <span
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                    style={{ color: "var(--text-muted)", border: "1px solid var(--border)" }}
                >
                    Slow movers
                </span>
            </div>
            <div className="flex flex-col gap-4">
                {ITEMS.map(item => (
                    <div key={item.name}>
                        <div className="flex items-center justify-between gap-3 text-[12px] mb-1.5">
                            <span className="font-medium" style={{ color: "var(--foreground)" }}>{item.name}</span>
                            <span style={{ color: "var(--text-subtle)" }}>
                                Margin <strong style={{ color: "var(--foreground)" }}>{item.margin}</strong>
                            </span>
                        </div>
                        <Meter value={item.sales} />
                    </div>
                ))}
            </div>
        </PanelFrame>
    );
}