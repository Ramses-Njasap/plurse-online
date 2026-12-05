// app/components/SolutionsShared.tsx
// Small pieces shared by the desktop dropdown and the mobile drawer.

import type { CategoryIconKey } from "@/data/nav/solutions";

const P = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
};

export function CategoryIcon({ name, size = 18 }: { name: CategoryIconKey; size?: number }) {
    switch (name) {
        case "software":
            return (
                <svg width={size} height={size} {...P}>
                    <rect x="3" y="3" width="7" height="9" rx="1.5" />
                    <rect x="14" y="3" width="7" height="5" rx="1.5" />
                    <rect x="14" y="12" width="7" height="9" rx="1.5" />
                    <rect x="3" y="16" width="7" height="5" rx="1.5" />
                </svg>
            );
        case "knowledge":
            return (
                <svg width={size} height={size} {...P}>
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                </svg>
            );
        case "development":
            return (
                <svg width={size} height={size} {...P}>
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                </svg>
            );
        case "assessment":
            return (
                <svg width={size} height={size} {...P}>
                    <rect x="8" y="2" width="8" height="4" rx="1" />
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <path d="m9 14 2 2 4-4" />
                </svg>
            );
        case "network":
            return (
                <svg width={size} height={size} {...P}>
                    <circle cx="12" cy="5" r="2.5" />
                    <circle cx="5" cy="18" r="2.5" />
                    <circle cx="19" cy="18" r="2.5" />
                    <path d="M12 7.5v4M12 11.5l-5.5 4M12 11.5l5.5 4" />
                </svg>
            );
        case "capital":
            return (
                <svg width={size} height={size} {...P}>
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                </svg>
            );
    }
}

export function SoonBadge({ label = "Coming soon" }: { label?: string }) {
    return (
        <span
            className="inline-flex items-center text-[9.5px] font-bold tracking-[0.1em] uppercase px-2 py-[3px] rounded-full whitespace-nowrap shrink-0"
            style={{
                background: "var(--brand-light)",
                border: "1px solid rgba(59,130,246,0.2)",
                color: "var(--brand)",
            }}
        >
            {label}
        </span>
    );
}