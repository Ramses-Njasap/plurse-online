// app/components/DesktopDropdown.tsx
// Desktop "Solutions" mega-dropdown.
// Left panel: static heading + a description that follows the selected category.
// Right panel: the six categories; click one to see its subcategories (which carry the links).

"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
    SOLUTION_CATEGORIES,
    SOLUTIONS_INTRO,
    isItemSoon,
    type SolutionCategory,
} from "@/data/nav/solutions";
import { CategoryIcon, SoonBadge } from "./SolutionsShared";

const ArrowRight = ({ size = 13 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// ── Right pane, step 1: categories ───────────────────────────────────────────
function CategoryList({ onSelect }: { onSelect: (id: string) => void }) {
    return (
        <>
            <p
                className="text-[10.5px] font-bold tracking-[0.16em] uppercase px-3 pt-1 pb-2"
                style={{ color: "var(--text-subtle)" }}
            >
                Choose a category
            </p>
            <div className="grid grid-cols-2 gap-1">
                {SOLUTION_CATEGORIES.map(c => (
                    <button
                        key={c.id}
                        type="button"
                        onClick={() => onSelect(c.id)}
                        className="flex items-start gap-3 p-3 rounded-xl text-left transition-colors hover:bg-[var(--surface-muted)]"
                        style={{ background: "none", border: "none", cursor: "pointer" }}
                    >
                        <span
                            className="flex items-center justify-center rounded-lg shrink-0 mt-0.5"
                            style={{
                                width: "32px",
                                height: "32px",
                                background: c.comingSoon ? "rgba(100,116,139,0.08)" : "var(--brand-light)",
                                color: c.comingSoon ? "var(--text-muted)" : "var(--brand)",
                                border: `1px solid ${c.comingSoon ? "var(--border)" : "rgba(59,130,246,0.18)"}`,
                            }}
                        >
                            <CategoryIcon name={c.icon} size={16} />
                        </span>
                        <span className="flex flex-col min-w-0 flex-1">
                            <span
                                className="text-[13.5px] font-semibold leading-snug"
                                style={{ color: "var(--foreground)" }}
                            >
                                {c.name}
                            </span>
                            <span className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                                <span className="text-[11.5px]" style={{ color: "var(--text-subtle)" }}>
                                    {c.items.length} solutions
                                </span>
                                {c.comingSoon && <SoonBadge label="Soon" />}
                            </span>
                        </span>
                    </button>
                ))}
            </div>
        </>
    );
}

// ── Right pane, step 2: subcategories ────────────────────────────────────────
function SubList({
    category,
    onBack,
    onNavigate,
}: {
    category: SolutionCategory;
    onBack: () => void;
    onNavigate: () => void;
}) {
    return (
        <>
            <div className="flex items-center justify-between gap-3 px-3 pt-1 pb-3">
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold"
                    style={{ color: "var(--brand)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
                >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden>
                        <path d="M13 8H3M7 4 3 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    All categories
                </button>
                {category.comingSoon && <SoonBadge />}
            </div>

            {category.comingSoon && (
                <p
                    className="text-[12px] leading-[1.6] mx-3 mb-2 px-3 py-2 rounded-lg"
                    style={{
                        color: "var(--text-muted)",
                        background: "var(--surface-muted)",
                        border: "1px solid var(--border)",
                    }}
                >
                    This category is coming soon. Here is what is on the way.
                </p>
            )}

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-1 gap-y-0.5 list-none p-0 m-0">
                {category.items.map(item => {
                    const soon = isItemSoon(category, item);
                    const rowStyle = { color: "var(--foreground)" };

                    const inner = (
                        <>
                            <span className="flex flex-col min-w-0">
                                <span className="text-[13.5px] font-medium leading-snug">{item.label}</span>
                                {item.hint && (
                                    <span className="text-[11.5px] mt-0.5" style={{ color: "var(--text-subtle)" }}>
                                        {item.hint}
                                    </span>
                                )}
                            </span>
                            {soon ? (
                                // Only show a badge on an item when the category itself is live.
                                !category.comingSoon && <SoonBadge label="Soon" />
                            ) : (
                                <span className="shrink-0 mt-0.5" style={{ color: "var(--text-subtle)" }}>
                                    <ArrowRight size={12} />
                                </span>
                            )}
                        </>
                    );

                    return (
                        <li key={item.label}>
                            {soon ? (
                                <span
                                    aria-disabled="true"
                                    className="flex items-start justify-between gap-3 px-3 py-2.5 rounded-lg"
                                    style={{ ...rowStyle, opacity: 0.5, cursor: "default" }}
                                >
                                    {inner}
                                </span>
                            ) : (
                                <Link
                                    href={item.href}
                                    onClick={onNavigate}
                                    className="flex items-start justify-between gap-3 px-3 py-2.5 rounded-lg transition-colors hover:bg-[var(--surface-muted)]"
                                    style={rowStyle}
                                >
                                    {inner}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ul>
        </>
    );
}

// ── Trigger + panel ──────────────────────────────────────────────────────────
export function DesktopDropdown() {
    const [open, setOpen] = useState(false);
    const [activeId, setActiveId] = useState<string | null>(null);

    const ref = useRef<HTMLLIElement>(null);
    const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const active = SOLUTION_CATEGORIES.find(c => c.id === activeId) ?? null;

    const close = useCallback(() => {
        setOpen(false);
        setActiveId(null);
    }, []);

    const openMenu = () => {
        if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
        setOpen(true);
    };

    const scheduleClose = () => {
        hoverTimeout.current = setTimeout(close, 140);
    };

    // Click outside + Escape
    useEffect(() => {
        const onDown = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) close();
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [close]);

    return (
        // NOTE: no `relative` on this <li>. The dropdown is positioned against the centred
        // <ul> in NavbarClient, so it stays centred and inside the viewport on tablets too.
        <li
            ref={ref}
            className="h-[68px] flex items-center"
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
        >
            <button
                type="button"
                onClick={openMenu}
                className="flex items-center gap-1.5 px-4 py-2 rounded-md text-[15px] font-medium transition-colors duration-150"
                style={{ color: open ? "var(--foreground)" : "var(--text-muted)", background: "none", border: "none", cursor: "pointer" }}
                aria-expanded={open}
                aria-haspopup="true"
            >
                Solutions
                <svg
                    width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden
                    style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 200ms ease" }}
                >
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {open && (
                <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50"
                    style={{ width: "min(780px, calc(100vw - 32px))" }}
                >
                    <div
                        className="grid"
                        style={{
                            gridTemplateColumns: "230px 1fr",
                            background: "var(--surface)",
                            borderRadius: "16px",
                            border: "1px solid var(--border)",
                            boxShadow: "0 16px 48px rgba(15,23,42,0.1), 0 4px 16px rgba(15,23,42,0.06)",
                            overflow: "hidden",
                            maxHeight: "calc(100vh - 100px)",
                        }}
                    >
                        {/* ── Left: heading stays, description follows the category ── */}
                        <div
                            className="flex flex-col justify-between p-6"
                            style={{ borderRight: "1px solid var(--border)", background: "var(--surface-muted)" }}
                        >
                            <div>
                                <p
                                    className="text-[11px] font-bold tracking-[0.18em] uppercase mb-2"
                                    style={{ color: "var(--brand)" }}
                                >
                                    Solutions
                                </p>
                                <h3
                                    className="text-[17px] font-bold tracking-[-0.02em] leading-[1.3] mb-3"
                                    style={{ color: "var(--foreground)", fontFamily: "var(--font-geist-sans)" }}
                                >
                                    Everything your business needs to grow.
                                </h3>

                                {active && (
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <span className="text-[13px] font-bold" style={{ color: "var(--brand)" }}>
                                            {active.name}
                                        </span>
                                        {active.comingSoon && <SoonBadge />}
                                    </div>
                                )}

                                <p className="text-[13px] leading-[1.65]" style={{ color: "var(--text-muted)" }}>
                                    {active ? active.description : SOLUTIONS_INTRO}
                                </p>
                            </div>

                            <Link
                                href="/solutions"
                                onClick={close}
                                className="inline-flex items-center gap-1.5 text-[13px] font-semibold mt-6"
                                style={{ color: "var(--brand)" }}
                            >
                                View all solutions
                                <ArrowRight />
                            </Link>
                        </div>

                        {/* ── Right: categories, then subcategories ── */}
                        <div className="p-3 overflow-y-auto" style={{ minHeight: "330px" }}>
                            {active ? (
                                <SubList
                                    category={active}
                                    onBack={() => setActiveId(null)}
                                    onNavigate={close}
                                />
                            ) : (
                                <CategoryList onSelect={setActiveId} />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </li>
    );
}