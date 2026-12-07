// src/components/solutions/overview/StatusChip.tsx

export default function StatusChip({ soon }: { soon: boolean }) {
    return (
        <span
            className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full whitespace-nowrap"
            style={{
                background: soon ? "var(--brand-light)" : "rgba(16,185,129,0.08)",
                border: `1px solid ${soon ? "rgba(59,130,246,0.2)" : "rgba(16,185,129,0.22)"}`,
                color: soon ? "var(--brand)" : "#10b981",
            }}
        >
            <span
                style={{
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: soon ? "var(--brand)" : "#10b981",
                    display: "inline-block",
                }}
            />
            {soon ? "Coming soon" : "Available now"}
        </span>
    );
}