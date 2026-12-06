// src/components/solution-pages/CtaButtons.tsx
// The two buttons used in the hero and the closing CTA.
// A "soon" solution swaps them for "tell us you're interested".

import Link from "next/link";
import type { SolutionStatus } from "@/data/solutions/software/types";

const base = {
    fontSize: "15px",
    padding: "0.75rem 1.6rem",
    borderRadius: "0.625rem",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
} as const;

export default function CtaButtons({
    status,
    center = false,
}: {
    status: SolutionStatus;
    center?: boolean;
}) {
    const live = status === "live";
    return (
        <div className={`flex flex-col sm:flex-row gap-3 ${center ? "items-center justify-center" : ""}`}>
            <Link
                href={live ? "/signup" : "/contact"}
                className="btn-primary"
                style={{ ...base, boxShadow: "0 2px 16px var(--brand-ring)" }}
            >
                {live ? "Get started" : "Tell us you're interested"}
            </Link>
            <Link
                href={live ? "/download" : "/solutions"}
                className="btn-ghost"
                style={{ ...base, border: "1px solid var(--border-strong)", color: "var(--foreground)" }}
            >
                {live ? "Download Plurse" : "All solutions"}
            </Link>
        </div>
    );
}