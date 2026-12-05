// src/components/home/mission/StatusBadge.tsx
// Honest availability label shared by the pillars and the pathway.

import type { Status } from "@/data/home/mission";

export default function StatusBadge({ status }: { status: Status }) {
    const available = status === "available";
    return (
        <span
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
            style={{
                background: available ? "var(--brand-light)" : "var(--surface-muted)",
                color: available ? "var(--brand)" : "var(--text-muted)",
                border: `1px solid ${available ? "rgba(59,130,246,0.2)" : "var(--border)"}`,
            }}
        >
            {available && (
                <span className="block w-1.5 h-1.5 rounded-full" style={{ background: "var(--brand)" }} />
            )}
            {available ? "Available now" : "Coming soon"}
        </span>
    );
}