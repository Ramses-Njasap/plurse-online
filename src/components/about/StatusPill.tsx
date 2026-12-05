// src/components/about/StatusPill.tsx
// Shared "Available now" / "Coming soon" label (same look as the existing Pillars badges).

import type { VisionStatus } from "@/data/about/vision";

const StatusPill = ({ status }: { status: VisionStatus }) => {
    const live = status === "live";
    return (
        <span
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full whitespace-nowrap"
            style={{
                background: live ? "rgba(16,185,129,0.08)" : "var(--brand-light)",
                border: `1px solid ${live ? "rgba(16,185,129,0.2)" : "rgba(59,130,246,0.2)"}`,
                color: live ? "#10b981" : "var(--brand)",
            }}
        >
            <span
                style={{
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: live ? "#10b981" : "var(--brand)",
                    display: "inline-block",
                }}
            />
            {live ? "Available now" : "Coming soon"}
        </span>
    );
};

export default StatusPill;