// src/components/solutions/overview/ChapterArt.tsx
// Six abstract illustrations, one per solution area. Drawn in code: no photos, no requests.
// Palette: the brand blue in several tints, on the site's own surface colours.

import type { CategoryIconKey } from "@/data/nav/solutions";

const BR = "var(--brand)";
const T1 = "rgba(59,130,246,0.14)";
const T2 = "rgba(59,130,246,0.28)";
const T3 = "rgba(59,130,246,0.5)";
const LINE = "var(--border-strong)";

// ── 01 Software: a dashboard in pieces ───────────────────────────────────────
function SoftwareArt() {
    const bars = [52, 88, 66, 116, 84, 140];
    return (
        <>
            <rect x="28" y="28" width="344" height="244" rx="20" fill="var(--surface)" stroke={LINE} />
            <circle cx="52" cy="52" r="5" fill="#fc5c57" />
            <circle cx="70" cy="52" r="5" fill="#fdbc2c" />
            <circle cx="88" cy="52" r="5" fill="#33c748" />
            <path d="M28 72H372" stroke="var(--border)" />
            {bars.map((h, i) => (
                <rect key={i} x={54 + i * 31} y={252 - h} width="21" height={h} rx="6" fill={i === 5 ? BR : T2} />
            ))}
            <rect x="248" y="90" width="108" height="76" rx="12" fill="var(--surface-muted)" stroke="var(--border)" />
            <polyline points="260,150 282,128 304,138 328,110 346,102" fill="none" stroke={BR} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="346" cy="102" r="5" fill={BR} />
            <rect x="248" y="178" width="108" height="76" rx="12" fill="var(--surface-muted)" stroke="var(--border)" />
            <circle cx="288" cy="216" r="22" fill="none" stroke="var(--border)" strokeWidth="9" />
            <circle cx="288" cy="216" r="22" fill="none" stroke={BR} strokeWidth="9" strokeDasharray="88 138" strokeLinecap="round" transform="rotate(-90 288 216)" />
            <path d="M322 208h22M322 224h14" stroke={T3} strokeWidth="4" strokeLinecap="round" />
        </>
    );
}

// ── 02 Knowledge: an open book, a sun rising ─────────────────────────────────
function KnowledgeArt() {
    const rays = Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI * 2) / 12;
        return { x1: 200 + 64 * Math.cos(a), y1: 128 + 64 * Math.sin(a), x2: 200 + 84 * Math.cos(a), y2: 128 + 84 * Math.sin(a) };
    });
    return (
        <>
            <defs>
                <radialGradient id="pl-sun" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
                    <stop offset="100%" stopColor="rgba(59,130,246,0.12)" />
                </radialGradient>
            </defs>
            <circle cx="200" cy="128" r="104" fill={T1} />
            {rays.map((r, i) => (
                <line key={i} {...r} stroke={T3} strokeWidth="3" strokeLinecap="round" />
            ))}
            <circle cx="200" cy="128" r="48" fill="url(#pl-sun)" stroke={BR} strokeWidth="2" />
            <path d="M200 214C170 198 120 194 70 206V268C120 256 170 260 200 276Z" fill="var(--surface)" stroke={LINE} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M200 214C230 198 280 194 330 206V268C280 256 230 260 200 276Z" fill="var(--surface)" stroke={LINE} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M200 214V276" stroke={LINE} strokeWidth="1.8" />
            <path d="M92 222c28-5 62-3 90 8M92 238c28-5 62-3 90 8M218 230c28-11 62-13 90-8M218 246c28-11 62-13 90-8" stroke={T2} strokeWidth="3" strokeLinecap="round" fill="none" />
        </>
    );
}

// ── 03 Business development: steps, a path and a flag ────────────────────────
function DevelopmentArt() {
    const heights = [46, 82, 118, 158, 204];
    return (
        <>
            <defs>
                <linearGradient id="pl-step" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.14)" />
                    <stop offset="100%" stopColor="rgba(59,130,246,0.6)" />
                </linearGradient>
            </defs>
            <path d="M30 270H370" stroke={LINE} strokeWidth="1.8" strokeLinecap="round" />
            {heights.map((h, i) => (
                <rect key={i} x={48 + i * 62} y={270 - h} width="48" height={h} rx="8" fill={i === 4 ? BR : "url(#pl-step)"} />
            ))}
            <path d="M62 196C130 188 200 150 296 70" fill="none" stroke={BR} strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
            <path d="M296 70l-12 2 6 10z" fill={BR} />
            <path d="M334 66V30" stroke={BR} strokeWidth="3" strokeLinecap="round" />
            <path d="M334 30l32 10-32 10z" fill={BR} />
        </>
    );
}

// ── 04 Assessment: a radar of six measures ───────────────────────────────────
function AssessmentArt() {
    const cx = 200, cy = 150, R = 96;
    const labels = ["Finance", "Team", "Market", "Operations", "Leadership", "Readiness"];
    const values = [0.82, 0.58, 0.9, 0.66, 0.76, 0.5];
    const pt = (i: number, r: number) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
    };
    const ring = (f: number) => Array.from({ length: 6 }, (_, i) => pt(i, R * f).join(",")).join(" ");
    const shape = values.map((v, i) => pt(i, R * v).join(",")).join(" ");
    return (
        <>
            {[1, 0.66, 0.33].map(f => (
                <polygon key={f} points={ring(f)} fill={f === 1 ? "var(--surface)" : "none"} stroke={LINE} strokeWidth="1.2" />
            ))}
            {Array.from({ length: 6 }, (_, i) => {
                const [x, y] = pt(i, R);
                return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--border)" />;
            })}
            <polygon points={shape} fill={T2} stroke={BR} strokeWidth="2.5" strokeLinejoin="round" />
            {values.map((v, i) => {
                const [x, y] = pt(i, R * v);
                return <circle key={i} cx={x} cy={y} r="5" fill="var(--surface)" stroke={BR} strokeWidth="2.5" />;
            })}
            {labels.map((l, i) => {
                const [x, y] = pt(i, R + 22);
                return (
                    <text key={l} x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="var(--text-muted)" fontFamily="var(--font-geist-sans)">
                        {l}
                    </text>
                );
            })}
        </>
    );
}

// ── 05 Opportunities & networking: a web of connections ──────────────────────
function NetworkArt() {
    const hub = { x: 200, y: 150 };
    const nodes = [
        { x: 86, y: 78, r: 15 }, { x: 318, y: 66, r: 19 }, { x: 350, y: 168, r: 12 },
        { x: 282, y: 246, r: 17 }, { x: 112, y: 232, r: 21 }, { x: 56, y: 154, r: 10 },
    ];
    const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]];
    return (
        <>
            <circle cx={hub.x} cy={hub.y} r="120" fill={T1} />
            {links.map(([a, b], i) => (
                <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={LINE} strokeDasharray="3 6" />
            ))}
            {nodes.map((n, i) => (
                <line key={i} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} stroke={T3} strokeWidth="2" />
            ))}
            {nodes.map((n, i) => (
                <g key={i}>
                    <circle cx={n.x} cy={n.y} r={n.r + 7} fill={T1} />
                    <circle cx={n.x} cy={n.y} r={n.r} fill="var(--surface)" stroke={BR} strokeWidth="2" />
                    <circle cx={n.x} cy={n.y} r={n.r / 3} fill={BR} />
                </g>
            ))}
            <circle cx={hub.x} cy={hub.y} r="38" fill={T2} />
            <circle cx={hub.x} cy={hub.y} r="28" fill={BR} />
            <text x={hub.x} y={hub.y + 8} textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff" fontFamily="var(--font-geist-sans)">P</text>
        </>
    );
}

// ── 06 Capital & funding: a rising curve and a stack of coins ────────────────
function CapitalArt() {
    return (
        <>
            <defs>
                <linearGradient id="pl-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.38)" />
                    <stop offset="100%" stopColor="rgba(59,130,246,0)" />
                </linearGradient>
            </defs>
            {[90, 150, 210].map(y => (
                <path key={y} d={`M30 ${y}H370`} stroke="var(--border)" strokeDasharray="3 6" />
            ))}
            <path d="M30 262H370" stroke={LINE} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M30 262C90 258 130 236 178 206S280 120 370 70V262Z" fill="url(#pl-area)" />
            <path d="M30 262C90 258 130 236 178 206S280 120 370 70" fill="none" stroke={BR} strokeWidth="3.5" strokeLinecap="round" />
            {[0, 1, 2, 3].map(i => (
                <ellipse key={i} cx="312" cy={252 - i * 16} rx="34" ry="10" fill="var(--surface)" stroke={BR} strokeWidth="2.2" />
            ))}
            <ellipse cx="312" cy="188" rx="34" ry="10" fill={BR} />
            <circle cx="372" cy="70" r="6" fill={BR} />
            <circle cx="372" cy="70" r="13" fill="none" stroke={T2} strokeWidth="2" />
        </>
    );
}

const ART: Record<CategoryIconKey, () => React.JSX.Element> = {
    software: SoftwareArt,
    knowledge: KnowledgeArt,
    development: DevelopmentArt,
    assessment: AssessmentArt,
    network: NetworkArt,
    capital: CapitalArt,
};

export default function ChapterArt({ kind, label }: { kind: CategoryIconKey; label: string }) {
    const Art = ART[kind];
    return (
        <div
            className="relative rounded-3xl p-5 sm:p-7"
            style={{
                background:
                    "radial-gradient(120% 90% at 20% 0%, rgba(59,130,246,0.1) 0%, rgba(59,130,246,0) 60%), var(--surface-muted)",
                border: "1px solid var(--border)",
                boxShadow: "0 28px 70px rgba(15,23,42,0.09)",
            }}
        >
            <svg viewBox="0 0 400 300" className="block w-full h-auto" role="img" aria-label={`${label} illustration`}>
                <Art />
            </svg>
            <span
                className="absolute left-5 bottom-4 sm:left-7 text-[10.5px] tracking-[0.14em] uppercase"
                style={{ color: "var(--text-subtle)", fontFamily: "var(--font-geist-mono)" }}
            >
                {label}
            </span>
        </div>
    );
}