// app/components/MobileMenu.tsx
// Mobile drawer. The hamburger button lives in NavbarClient (inside the header);
// this drawer is rendered OUTSIDE the header on purpose, because a header with
// backdrop-filter becomes the containing block for `position: fixed` children.

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    SOLUTION_CATEGORIES,
    SOLUTIONS_INTRO,
    isItemSoon,
} from "@/data/nav/solutions";
import { CategoryIcon, SoonBadge } from "./SolutionsShared";

interface MobileMenuProps {
    open: boolean;
    onClose: () => void;
    loggedIn: boolean;
    navLinks: Array<{ label: string; href: string }>;
}

const Chevron = ({ open, size = 16 }: { open: boolean; size?: number }) => (
    <svg
        width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden
        style={{ color: "var(--text-subtle)", transform: open ? "rotate(180deg)" : "none", transition: "transform 250ms ease", flexShrink: 0 }}
    >
        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

// Smooth height animation that also removes collapsed content from tab order.
const Collapse = ({ open, children }: { open: boolean; children: React.ReactNode }) => (
    <div
        style={{
            display: "grid",
            gridTemplateRows: open ? "1fr" : "0fr",
            visibility: open ? "visible" : "hidden",
            transition: `grid-template-rows 300ms ease, visibility 0s linear ${open ? "0s" : "300ms"}`,
        }}
    >
        <div style={{ overflow: "hidden" }}>{children}</div>
    </div>
);

export function MobileMenu({ open, onClose, loggedIn, navLinks }: MobileMenuProps) {
    const [solOpen, setSolOpen] = useState(false);
    const [activeId, setActiveId] = useState<string | null>(null);

    // Lock page scroll while the drawer is open
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    // Escape closes the drawer
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    // Reset the accordions after the drawer has faded out
    useEffect(() => {
        if (open) return;
        const t = setTimeout(() => { setSolOpen(false); setActiveId(null); }, 280);
        return () => clearTimeout(t);
    }, [open]);

    return (
        <div
            className="fixed inset-0 z-40 md:hidden flex flex-col"
            aria-hidden={!open}
            style={{
                background: "rgba(250,250,249,0.97)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                opacity: open ? 1 : 0,
                visibility: open ? "visible" : "hidden",
                pointerEvents: open ? "auto" : "none",
                transition: `opacity 250ms ease, visibility 0s linear ${open ? "0s" : "250ms"}`,
            }}
        >
            {/* Spacer so the header (logo + close button) stays visible above the drawer */}
            <div className="h-[68px] shrink-0 border-b" style={{ borderColor: "var(--border)" }} />

            <div className="flex flex-col flex-1 px-5 pt-4 pb-8 overflow-y-auto">
                <ul className="flex flex-col mb-6 list-none p-0 m-0">

                    {/* ── Solutions accordion ── */}
                    <li style={{ borderBottom: "1px solid var(--border)" }}>
                        <button
                            type="button"
                            onClick={() => setSolOpen(v => !v)}
                            aria-expanded={solOpen}
                            className="flex items-center justify-between w-full py-4 text-[16px] font-medium"
                            style={{ color: "var(--foreground)", background: "none", border: "none", cursor: "pointer" }}
                        >
                            Solutions
                            <Chevron open={solOpen} />
                        </button>

                        <Collapse open={solOpen}>
                            <div className="pb-3">
                                <p className="text-[12.5px] leading-[1.6] px-1 pb-3" style={{ color: "var(--text-muted)" }}>
                                    {SOLUTIONS_INTRO}
                                </p>

                                {SOLUTION_CATEGORIES.map(cat => {
                                    const isActive = activeId === cat.id;
                                    return (
                                        <div key={cat.id} style={{ borderTop: "1px solid var(--border)" }}>
                                            {/* Category row */}
                                            <button
                                                type="button"
                                                onClick={() => setActiveId(isActive ? null : cat.id)}
                                                aria-expanded={isActive}
                                                className="flex items-center gap-3 w-full py-3 px-1 text-left"
                                                style={{ background: "none", border: "none", cursor: "pointer" }}
                                            >
                                                <span
                                                    className="flex items-center justify-center rounded-lg shrink-0"
                                                    style={{
                                                        width: "30px",
                                                        height: "30px",
                                                        background: cat.comingSoon ? "rgba(100,116,139,0.08)" : "var(--brand-light)",
                                                        color: cat.comingSoon ? "var(--text-muted)" : "var(--brand)",
                                                        border: `1px solid ${cat.comingSoon ? "var(--border)" : "rgba(59,130,246,0.18)"}`,
                                                    }}
                                                >
                                                    <CategoryIcon name={cat.icon} size={16} />
                                                </span>
                                                <span className="flex-1 min-w-0 flex flex-wrap items-center gap-x-2 gap-y-1">
                                                    <span className="text-[14.5px] font-semibold" style={{ color: "var(--foreground)" }}>
                                                        {cat.name}
                                                    </span>
                                                    {cat.comingSoon && <SoonBadge />}
                                                </span>
                                                <Chevron open={isActive} size={14} />
                                            </button>

                                            {/* Subcategories */}
                                            <Collapse open={isActive}>
                                                <div className="pl-[42px] pr-1 pb-3">
                                                    <p className="text-[12.5px] leading-[1.6] mb-2" style={{ color: "var(--text-muted)" }}>
                                                        {cat.description}
                                                    </p>
                                                    {cat.comingSoon && (
                                                        <p
                                                            className="text-[12px] leading-[1.5] mb-2 px-3 py-2 rounded-lg"
                                                            style={{
                                                                color: "var(--text-muted)",
                                                                background: "var(--surface-muted)",
                                                                border: "1px solid var(--border)",
                                                            }}
                                                        >
                                                            Coming soon. Here is what is on the way.
                                                        </p>
                                                    )}

                                                    <ul className="flex flex-col list-none p-0 m-0">
                                                        {cat.items.map(item => {
                                                            const soon = isItemSoon(cat, item);
                                                            const content = (
                                                                <>
                                                                    <span className="flex flex-col min-w-0">
                                                                        <span className="text-[14px] font-medium leading-snug">{item.label}</span>
                                                                        {item.hint && (
                                                                            <span className="text-[11.5px] mt-0.5" style={{ color: "var(--text-subtle)" }}>
                                                                                {item.hint}
                                                                            </span>
                                                                        )}
                                                                    </span>
                                                                    {soon ? (
                                                                        !cat.comingSoon && <SoonBadge label="Soon" />
                                                                    ) : (
                                                                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden style={{ color: "var(--text-subtle)", flexShrink: 0 }}>
                                                                            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                                        </svg>
                                                                    )}
                                                                </>
                                                            );

                                                            return (
                                                                <li key={item.label}>
                                                                    {soon ? (
                                                                        <span
                                                                            aria-disabled="true"
                                                                            className="flex items-center justify-between gap-3 py-2.5"
                                                                            style={{ color: "var(--foreground)", opacity: 0.5, cursor: "default" }}
                                                                        >
                                                                            {content}
                                                                        </span>
                                                                    ) : (
                                                                        <Link
                                                                            href={item.href}
                                                                            onClick={onClose}
                                                                            className="flex items-center justify-between gap-3 py-2.5"
                                                                            style={{ color: "var(--foreground)" }}
                                                                        >
                                                                            {content}
                                                                        </Link>
                                                                    )}
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                </div>
                                            </Collapse>
                                        </div>
                                    );
                                })}

                                <Link
                                    href="/solutions"
                                    onClick={onClose}
                                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold mt-3 px-1"
                                    style={{ color: "var(--brand)" }}
                                >
                                    View all solutions
                                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden>
                                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                        </Collapse>
                    </li>

                    {/* ── Static links ── */}
                    {navLinks.map(({ label, href }, i) => (
                        <li
                            key={label}
                            style={{
                                borderBottom: "1px solid var(--border)",
                                transform: open ? "translateY(0)" : "translateY(8px)",
                                opacity: open ? 1 : 0,
                                transition: `transform 280ms ease ${(i + 1) * 45 + 60}ms, opacity 280ms ease ${(i + 1) * 45 + 60}ms`,
                            }}
                        >
                            <Link
                                href={href}
                                onClick={onClose}
                                className="flex items-center justify-between py-4 text-[16px] font-medium"
                                style={{ color: "var(--foreground)" }}
                            >
                                {label}
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden style={{ color: "var(--text-subtle)" }}>
                                    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* ── Account CTAs ── */}
                <div
                    className="flex flex-col gap-3 mt-auto"
                    style={{
                        transform: open ? "translateY(0)" : "translateY(8px)",
                        opacity: open ? 1 : 0,
                        transition: "transform 280ms ease 280ms, opacity 280ms ease 280ms",
                    }}
                >
                    {loggedIn ? (
                        <Link href="/dashboard" onClick={onClose} className="btn-primary w-full py-3.5 rounded-xl text-[15px]" style={{ justifyContent: "center" }}>
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/signup" onClick={onClose} className="btn-primary w-full py-3.5 rounded-xl text-[15px]" style={{ justifyContent: "center" }}>
                                Get started
                            </Link>
                            <Link href="/login" onClick={onClose} className="btn-ghost w-full py-3.5 rounded-xl text-[15px]" style={{ justifyContent: "center", background: "var(--surface-muted)", color: "var(--foreground)" }}>
                                Log in
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}