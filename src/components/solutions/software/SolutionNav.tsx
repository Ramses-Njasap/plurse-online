// src/components/solutions/software/SolutionNav.tsx
// Previous / next solution, with a dot for every live software solution.
//
// Accepts EITHER signature, so old and new pages both compile:
//   <SolutionNav slug="analytics" />                 (new pages: neighbours are computed)
//   <SolutionNav prev={prev} next={next} />          (existing pages: you pass them in)
//
// The prev/next items are typed loosely on purpose: this file has not seen your
// `SolutionNavItem` type, so it reads `href` / `label` (or `tag`, `title`, `name`,
// `slug`, `id`) at runtime instead of depending on its exact shape.

import Link from "next/link";
import { LIVE_SOLUTIONS, getNeighbours } from "@/data/solutions/software/navigation";

type NavItemLike = object | null | undefined;

type Props =
    | { slug: string; prev?: undefined; next?: undefined }
    | { slug?: undefined; prev?: NavItemLike; next?: NavItemLike };

interface Resolved {
    href: string;
    label: string;
}

const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : undefined);

function resolve(item: NavItemLike): Resolved | null {
    if (!item) return null;
    const r = item as Record<string, unknown>;
    const key = str(r.slug) ?? str(r.id);
    const href = str(r.href) ?? (key ? `/solutions/software/${key}` : undefined);
    if (!href) return null;
    const label = str(r.label) ?? str(r.tag) ?? str(r.title) ?? str(r.name) ?? "Solution";
    return { href, label };
}

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
            d={dir === "right" ? "M6 4l4 4-4 4" : "M10 4L6 8l4 4"}
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
        />
    </svg>
);

const circle = {
    width: "40px",
    height: "40px",
    border: "1px solid var(--border-strong)",
    color: "var(--foreground)",
    background: "var(--surface)",
} as const;

export default function SolutionNav(props: Props) {
    let prev: Resolved | null;
    let next: Resolved | null;
    let currentHref: string | null = null;

    if (props.slug !== undefined) {
        // New-style call: work everything out from the slug.
        currentHref = `/solutions/software/${props.slug}`;
        const n = getNeighbours(currentHref);
        prev = resolve(n.prev);
        next = resolve(n.next);
    } else {
        // Existing-style call: use what the page passed in, and infer which dot is current.
        prev = resolve(props.prev);
        next = resolve(props.next);

        const total = LIVE_SOLUTIONS.length;
        const nextHref = next?.href;
        const prevHref = prev?.href;
        const iNext = nextHref ? LIVE_SOLUTIONS.findIndex(s => s.href === nextHref) : -1;
        const iPrev = prevHref ? LIVE_SOLUTIONS.findIndex(s => s.href === prevHref) : -1;

        const idx =
            iNext !== -1 ? (iNext - 1 + total) % total :
            iPrev !== -1 ? (iPrev + 1) % total :
            -1;

        currentHref = idx !== -1 ? LIVE_SOLUTIONS[idx].href : null;
    }

    const showDots = currentHref !== null && LIVE_SOLUTIONS.length > 1;

    return (
        <section
            className="relative z-10 px-5 sm:px-8 py-12"
            style={{ background: "var(--background)", borderTop: "1px solid var(--border)" }}
        >
            <nav aria-label="Solutions" className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-6">
                {/* Previous */}
                <div className="flex-1 min-w-[140px]">
                    {prev && (
                        <Link href={prev.href} className="inline-flex items-center gap-3" style={{ textDecoration: "none" }}>
                            <span className="flex items-center justify-center rounded-full" style={circle}><Arrow dir="left" /></span>
                            <span className="flex flex-col">
                                <span className="text-[11px]" style={{ color: "var(--text-subtle)" }}>Previous solution</span>
                                <span className="text-[14px] font-semibold" style={{ color: "var(--foreground)" }}>{prev.label}</span>
                            </span>
                        </Link>
                    )}
                </div>

                {/* Dots */}
                {showDots && (
                    <ul className="order-last sm:order-none w-full sm:w-auto flex items-center justify-center gap-2 list-none p-0 m-0">
                        {LIVE_SOLUTIONS.map(s => {
                            const current = s.href === currentHref;
                            return (
                                <li key={s.href}>
                                    <Link
                                        href={s.href}
                                        aria-label={s.label}
                                        aria-current={current ? "page" : undefined}
                                        className="block rounded-full"
                                        style={{
                                            width: current ? "22px" : "7px",
                                            height: "7px",
                                            background: current ? "var(--brand)" : "var(--border-strong)",
                                            transition: "width 250ms ease, background 250ms ease",
                                        }}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                )}

                {/* Next */}
                <div className="flex-1 min-w-[140px] flex justify-end">
                    {next && (
                        <Link href={next.href} className="inline-flex items-center gap-3 text-right" style={{ textDecoration: "none" }}>
                            <span className="flex flex-col">
                                <span className="text-[11px]" style={{ color: "var(--text-subtle)" }}>Next solution</span>
                                <span className="text-[14px] font-semibold" style={{ color: "var(--foreground)" }}>{next.label}</span>
                            </span>
                            <span className="flex items-center justify-center rounded-full" style={circle}><Arrow dir="right" /></span>
                        </Link>
                    )}
                </div>
            </nav>
        </section>
    );
}