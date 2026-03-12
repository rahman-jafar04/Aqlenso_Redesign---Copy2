"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    const getHref = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
        if (pathname === "/") {
            e.preventDefault();
            const element = document.getElementById(hash.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
                window.history.pushState(null, "", hash);
            }
        }
        if (isOpen) closeMenu();
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center transition-all duration-400 ${scrolled ? "scrolled" : ""
                    }`}
            >
                <div className="text-2xl font-bold font-display tracking-widest text-white">
                    AQLENSO
                </div>
                <div className="hidden md:flex gap-8">
                    <Link
                        href={getHref("#work")}
                        onClick={(e) => handleNavigation(e, "#work")}
                        className="text-sm font-bold tracking-widest hover:text-neon-cyan transition-colors uppercase"
                    >
                        Missions
                    </Link>
                    <Link
                        href={getHref("#studio")}
                        onClick={(e) => handleNavigation(e, "#studio")}
                        className="text-sm font-bold tracking-widest hover:text-neon-cyan transition-colors uppercase"
                    >
                        Studio
                    </Link>
                    <Link
                        href={getHref("#portfolio")}
                        onClick={(e) => handleNavigation(e, "#portfolio")}
                        className="text-sm font-bold tracking-widest hover:text-neon-cyan transition-colors uppercase"
                    >
                        Labs
                    </Link>
                    <Link
                        href={getHref("#academy")}
                        onClick={(e) => handleNavigation(e, "#academy")}
                        className="text-sm font-bold tracking-widest hover:text-neon-cyan transition-colors uppercase"
                    >
                        Academy
                    </Link>
                    <Link
                        href={getHref("#demo")}
                        onClick={(e) => handleNavigation(e, "#demo")}
                        className="text-sm font-bold tracking-widest hover:text-neon-cyan transition-colors uppercase"
                    >
                        Prototype
                    </Link>
                    <Link
                        href={getHref("#contact")}
                        onClick={(e) => handleNavigation(e, "#contact")}
                        className="text-sm font-bold tracking-widest hover:text-neon-cyan transition-colors uppercase"
                    >
                        Connect
                    </Link>
                </div>
                <div className="hidden md:block text-sm font-mono opacity-50">
                    EST. 2026
                </div>

                <button
                    className={`hamburger md:hidden ${isOpen ? "open" : ""}`}
                    onClick={toggleMenu}
                    aria-label="Open menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </nav>

            {/* Drawer Overlay */}
            <div
                className={`drawer-overlay ${isOpen ? "open" : ""}`}
                onClick={closeMenu}
            ></div>

            {/* Side Drawer */}
            <div className={`side-drawer ${isOpen ? "open" : ""}`}>
                <Link href={getHref("#work")} className="drawer-link" onClick={(e) => handleNavigation(e, "#work")}>
                    Missions
                </Link>
                <Link href={getHref("#studio")} className="drawer-link" onClick={(e) => handleNavigation(e, "#studio")}>
                    Studio
                </Link>
                <Link href={getHref("#portfolio")} className="drawer-link" onClick={(e) => handleNavigation(e, "#portfolio")}>
                    Labs
                </Link>
                <Link href={getHref("#academy")} className="drawer-link" onClick={(e) => handleNavigation(e, "#academy")}>
                    Academy
                </Link>
                <Link href={getHref("#demo")} className="drawer-link" onClick={(e) => handleNavigation(e, "#demo")}>
                    Prototype
                </Link>
                <Link href={getHref("#contact")} className="drawer-link" onClick={(e) => handleNavigation(e, "#contact")}>
                    Connect
                </Link>
                <span className="text-xs font-mono text-white/30 mt-8">EST. 2026</span>
            </div>
        </>
    );
}
