// src/components/solution-pages/visuals/AutomationVisuals.tsx

import { PanelFrame, Toggle, ProductArt } from "./primitives";
import { Icon } from "../Icons";
import type { IconKey } from "@/data/solutions/software/types";

// ── Product → post → published (hero) ────────────────────────────────────────
function Stage({
    art,
    title,
    sub,
    chip,
}: {
    art: React.ReactNode;
    title: string;
    sub: string;
    chip: string;
}) {
    return (
        <div
            className="flex items-center gap-3 rounded-lg px-3.5 py-3"
            style={{ background: "var(--surface-muted)", border: "1px solid var(--border)" }}
        >
            <span
                className="flex items-center justify-center rounded-lg shrink-0"
                style={{ width: "46px", height: "46px", background: "var(--surface)", border: "1px solid var(--border)", color: "var(--brand)" }}
            >
                {art}
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold leading-snug" style={{ color: "var(--foreground)" }}>{title}</p>
                <p className="text-[11.5px] leading-snug mt-0.5" style={{ color: "var(--text-muted)" }}>{sub}</p>
            </div>
            <span
                className="text-[9.5px] font-bold tracking-[0.08em] uppercase px-2 py-[3px] rounded-full whitespace-nowrap shrink-0"
                style={{ background: "var(--brand-light)", color: "var(--brand)", border: "1px solid rgba(59,130,246,0.2)" }}
            >
                {chip}
            </span>
        </div>
    );
}

const Connector = () => (
    <span aria-hidden className="self-center flex flex-col items-center py-1" style={{ color: "var(--border-strong)" }}>
        <span className="block w-px h-3" style={{ background: "currentColor" }} />
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </span>
);

export function PipelineVisual() {
    return (
        <PanelFrame title="Product to published post" tag="Illustration">
            <div className="flex flex-col">
                <Stage
                    art={<ProductArt size={34} />}
                    title="Cooking oil 5L"
                    sub="Photo, name and price from your inventory"
                    chip="In Plurse"
                />
                <Connector />
                <Stage
                    art={<Icon name="zap" size={20} />}
                    title="Post prepared"
                    sub="Image and wording ready to go"
                    chip="Automatic"
                />
                <Connector />
                <Stage
                    art={<Icon name="check" size={20} />}
                    title="Published to your Facebook page"
                    sub="No manual posting"
                    chip="Live"
                />
            </div>
        </PanelFrame>
    );
}

// ── Settings ─────────────────────────────────────────────────────────────────
const SETTINGS = [
    { label: "Post new products automatically", sub: "Uses the photo, name and price from your inventory", on: true },
    { label: "Pause promotion when a product is out of stock", sub: "Keeps your promotion in step with your stock", on: true },
    { label: "Share a weekly product highlight", sub: "Your best sellers, posted on schedule", on: false },
];

export function RulesVisual() {
    return (
        <PanelFrame title="Automation settings">
            <div
                className="flex items-center gap-2 text-[11.5px] mb-4"
                style={{ color: "var(--text-muted)" }}
            >
                <span className="block w-2 h-2 rounded-full" style={{ background: "#10b981" }} />
                Facebook page connected
            </div>
            <ul className="flex flex-col gap-3 list-none p-0 m-0">
                {SETTINGS.map(s => (
                    <li
                        key={s.label}
                        className="flex items-center gap-3 rounded-lg px-3.5 py-3"
                        style={{
                            background: "var(--surface-muted)",
                            border: "1px solid var(--border)",
                            opacity: s.on ? 1 : 0.65,
                        }}
                    >
                        <div className="flex-1 min-w-0">
                            <p className="text-[12.5px] font-medium leading-snug" style={{ color: "var(--foreground)" }}>{s.label}</p>
                            <p className="text-[11.5px] leading-snug mt-0.5" style={{ color: "var(--text-muted)" }}>{s.sub}</p>
                        </div>
                        <Toggle on={s.on} />
                    </li>
                ))}
            </ul>
        </PanelFrame>
    );
}

// ── Trigger → check → action — not used on the page right now ────────────────
const FLOW: { label: string; title: string; icon: IconKey }[] = [
    { label: "Trigger", title: "A product is added to Plurse", icon: "zap" },
    { label: "Check", title: "Photo, name and price are set", icon: "check" },
    { label: "Action", title: "Create the post and publish it to Facebook", icon: "bell" },
];

export function FlowVisual() {
    return (
        <PanelFrame title="One rule, step by step">
            <ol className="flex flex-col list-none p-0 m-0">
                {FLOW.map((node, i) => (
                    <li key={node.label} className="flex flex-col items-stretch">
                        <div
                            className="flex items-center gap-3 rounded-lg px-3.5 py-3"
                            style={{ background: "var(--surface-muted)", border: "1px solid var(--border)" }}
                        >
                            <span
                                className="flex items-center justify-center rounded-lg shrink-0"
                                style={{ width: "32px", height: "32px", background: "var(--brand-light)", color: "var(--brand)", border: "1px solid rgba(59,130,246,0.18)" }}
                            >
                                <Icon name={node.icon} size={16} />
                            </span>
                            <div className="min-w-0">
                                <p className="text-[9.5px] font-bold tracking-[0.12em] uppercase" style={{ color: "var(--text-subtle)" }}>{node.label}</p>
                                <p className="text-[12.5px] font-medium leading-snug" style={{ color: "var(--foreground)" }}>{node.title}</p>
                            </div>
                        </div>
                        {i < FLOW.length - 1 && <Connector />}
                    </li>
                ))}
            </ol>
        </PanelFrame>
    );
}

// ── Publishing log ───────────────────────────────────────────────────────────
const LOG = [
    { time: "08:00", text: "Post published", sub: "Cooking oil 5L · Facebook" },
    { time: "12:30", text: "Post published", sub: "Rice 25kg · Facebook" },
    { time: "17:45", text: "Promotion paused", sub: "Phone chargers · out of stock" },
    { time: "20:00", text: "Weekly highlight scheduled", sub: "Saturday, 9:00 AM" },
];

export function ActivityVisual() {
    return (
        <PanelFrame title="Publishing log · Today">
            <ol className="flex flex-col list-none p-0 m-0">
                {LOG.map((e, i) => (
                    <li key={e.time} className="flex gap-3">
                        <div className="flex flex-col items-center shrink-0">
                            <span
                                className="block rounded-full mt-1.5"
                                style={{ width: "9px", height: "9px", background: "var(--brand)", boxShadow: "0 0 0 4px rgba(59,130,246,0.15)" }}
                            />
                            {i < LOG.length - 1 && <span className="flex-1 w-px mt-1" style={{ background: "var(--border-strong)" }} />}
                        </div>
                        <div className="pb-5 min-w-0">
                            <p className="text-[12.5px] font-medium" style={{ color: "var(--foreground)" }}>{e.text}</p>
                            <p className="text-[11.5px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                                <span style={{ fontFamily: "var(--font-geist-mono)", color: "var(--text-subtle)" }}>{e.time}</span>
                                {"  ·  "}{e.sub}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </PanelFrame>
    );
}