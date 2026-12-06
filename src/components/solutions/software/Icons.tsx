// src/components/solution-pages/Icons.tsx
// Inline icon set used by highlights, benefits and checklists.

import type { IconKey } from "@/data/solutions/software/types";

const base = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
};

export function Icon({ name, size = 20 }: { name: IconKey; size?: number }) {
    const p = { ...base, width: size, height: size };
    switch (name) {
        case "search": return (<svg {...p}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>);
        case "star": return (<svg {...p}><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></svg>);
        case "clock": return (<svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>);
        case "trend": return (<svg {...p}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>);
        case "coins": return (<svg {...p}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>);
        case "target": return (<svg {...p}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>);
        case "repeat": return (<svg {...p}><path d="M17 2l4 4-4 4" /><path d="M3 11V9a3 3 0 0 1 3-3h15" /><path d="M7 22l-4-4 4-4" /><path d="M21 13v2a3 3 0 0 1-3 3H3" /></svg>);
        case "zap": return (<svg {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>);
        case "users": return (<svg {...p}><circle cx="9" cy="7" r="4" /><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" /><path d="M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.87" /></svg>);
        case "shield": return (<svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>);
        case "bell": return (<svg {...p}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>);
        case "eye": return (<svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>);
        case "pin": return (<svg {...p}><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>);
        case "chart": return (<svg {...p}><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></svg>);
        case "check": return (<svg {...p}><polyline points="20 6 9 17 4 12" /></svg>);
    }
}

/** Square tinted icon tile, matching the rest of the site. */
export function IconTile({ name, size = 40 }: { name: IconKey; size?: number }) {
    return (
        <span
            className="flex items-center justify-center rounded-xl shrink-0"
            style={{
                width: `${size}px`,
                height: `${size}px`,
                background: "var(--brand-light)",
                color: "var(--brand)",
                border: "1px solid rgba(59,130,246,0.18)",
            }}
        >
            <Icon name={name} size={Math.round(size * 0.5)} />
        </span>
    );
}