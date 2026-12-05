// app/components/NavbarClient.tsx

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { DesktopDropdown } from "./DesktopDropdown";
import { MobileMenu } from "./MobileMenu";

const NAV_LINKS = [
    { label: "Download", href: "/download" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export default function NavbarClient({ loggedIn }: { loggedIn: boolean }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // If the window grows past the mobile breakpoint, close the drawer so scroll isn't left locked.
    useEffect(() => {
        const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
        <>
            <header
                className="fixed top-0 inset-x-0 z-50 transition-all duration-250"
                style={{
                    background: scrolled ? "rgba(250,250,249,0.9)" : "transparent",
                    backdropFilter: scrolled ? "blur(16px) saturate(1.6)" : "none",
                    WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.6)" : "none",
                    borderBottom: `1px solid ${scrolled ? "rgba(59,130,246,0.12)" : "transparent"}`,
                    boxShadow: scrolled ? "0 1px 24px rgba(15,23,42,0.05)" : "none",
                }}
            >
                <div className="max-w-6xl mx-auto px-5 sm:px-8">
                    <nav className="h-[68px] flex items-center justify-between gap-6">

                        {/* Logo */}
                        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 shrink-0 relative z-50">
                            <span className="flex items-center justify-center w-[32px] h-[32px] rounded-[8px] text-white text-[14px] font-bold tracking-tight select-none" style={{ background: "var(--brand)", boxShadow: "0 2px 6px var(--brand-ring)" }}>P</span>
                            <span className="text-[17px] font-semibold tracking-[-0.025em]" style={{ color: "var(--foreground)" }}>Plurse</span>
                        </Link>

                        {/* Desktop links (this <ul> is the positioning parent of the Solutions dropdown) */}
                        <ul className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 list-none p-0 m-0">
                            <DesktopDropdown />

                            {NAV_LINKS.map(({ label, href }) => (
                                <li key={label}>
                                    <Link href={href} className="px-4 py-2 rounded-md text-[15px] font-medium transition-colors" style={{ color: "var(--text-muted)" }}>{label}</Link>
                                </li>
                            ))}
                        </ul>

                        {/* Desktop CTAs */}
                        <div className="hidden md:flex items-center gap-2 shrink-0">
                            {loggedIn ? (
                                <Link href="/dashboard" className="btn-ghost" style={{ fontSize: "15px", padding: "0.55rem 1.2rem" }}>Dashboard</Link>
                            ) : (
                                <>
                                    <Link href="/login" className="btn-ghost" style={{ fontSize: "15px", padding: "0.55rem 1.2rem" }}>Log in</Link>
                                    <Link href="/signup" className="btn-primary" style={{ fontSize: "15px", padding: "0.55rem 1.2rem" }}>Get started</Link>
                                </>
                            )}
                        </div>

                        {/* Mobile hamburger */}
                        <button
                            type="button"
                            className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg gap-[5.5px] relative z-50"
                            onClick={() => setMenuOpen(v => !v)}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                        >
                            <span className="block rounded-full" style={{ width: "18px", height: "1.5px", background: "var(--foreground)", transition: "transform 280ms cubic-bezier(.4,0,.2,1)", transform: menuOpen ? "translateY(3.5px) rotate(45deg)" : "none" }} />
                            <span className="block rounded-full" style={{ width: "12px", height: "1.5px", background: "var(--foreground)", transition: "opacity 180ms ease", opacity: menuOpen ? 0 : 1, alignSelf: "flex-start", marginLeft: "3px" }} />
                            <span className="block rounded-full" style={{ width: "18px", height: "1.5px", background: "var(--foreground)", transition: "transform 280ms cubic-bezier(.4,0,.2,1)", transform: menuOpen ? "translateY(-3.5px) rotate(-45deg)" : "none" }} />
                        </button>

                    </nav>
                </div>
            </header>

            {/* Drawer lives OUTSIDE the header on purpose (see MobileMenu.tsx). */}
            <MobileMenu
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                loggedIn={loggedIn}
                navLinks={NAV_LINKS}
            />
        </>
    );
}