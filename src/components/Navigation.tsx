
"use client";

import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";

export default function Navigation() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;

        if (latest < 50) {
            setHidden(false);
            setScrolled(false);
        } else if (latest > previous && latest > 50) {
            setHidden(true);
            setScrolled(true);
        } else {
            setHidden(false);
            setScrolled(true);
        }
    });

    const navLinks = [
        { label: "About", href: "#about" },
        { label: "Stories", href: "#stories" },
        { label: "Join", href: "#join" },
    ];

    return (
        <>
            <motion.nav
                aria-label="Main navigation"
                variants={shouldReduceMotion ? {} : {
                    visible: { y: 0, opacity: 1 },
                    hidden: { y: "-120%", opacity: 0 },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={clsx(
                    "fixed top-4 left-4 right-4 z-50 flex items-center justify-between px-5 py-3 rounded-2xl transition-colors duration-300",
                    scrolled
                        ? "bg-black/60 backdrop-blur-md border border-white/10"
                        : "bg-black/20 backdrop-blur-sm border border-white/5"
                )}
            >
                {/* Left: Logo */}
                <div className="font-heading text-xl font-bold tracking-tighter uppercase text-white">
                    RUN CLUB
                </div>

                {/* Center: Links — desktop */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                    {navLinks.map(({ label, href }) => (
                        <Link
                            key={label}
                            href={href}
                            className="hover:text-white transition-colors duration-200 cursor-pointer"
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                {/* Right: CTA + mobile toggle */}
                <div className="flex items-center gap-3">
                    <Link
                        href="#join"
                        className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold bg-white text-black rounded-full hover:bg-[#ffaa00] transition-colors duration-200 cursor-pointer"
                    >
                        Join the Run
                    </Link>

                    {/* Mobile hamburger */}
                    <button
                        type="button"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((o) => !o)}
                        className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 cursor-pointer"
                    >
                        <span
                            className={clsx(
                                "block w-5 h-px bg-white transition-transform duration-200",
                                mobileOpen && "translate-y-[6px] rotate-45"
                            )}
                        />
                        <span
                            className={clsx(
                                "block w-5 h-px bg-white transition-opacity duration-200",
                                mobileOpen && "opacity-0"
                            )}
                        />
                        <span
                            className={clsx(
                                "block w-5 h-px bg-white transition-transform duration-200",
                                mobileOpen && "-translate-y-[6px] -rotate-45"
                            )}
                        />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile dropdown menu */}
            <motion.div
                initial={false}
                animate={mobileOpen ? { opacity: 1, y: 0, pointerEvents: "auto" as const } : { opacity: 0, y: -8, pointerEvents: "none" as const }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: "easeOut" }}
                className="fixed top-20 left-4 right-4 z-40 md:hidden rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 overflow-hidden"
            >
                <div className="flex flex-col py-4">
                    {navLinks.map(({ label, href }) => (
                        <Link
                            key={label}
                            href={href}
                            onClick={() => setMobileOpen(false)}
                            className="px-6 py-3 text-lg font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-150 cursor-pointer"
                        >
                            {label}
                        </Link>
                    ))}
                    <div className="px-6 pt-4 pb-2 border-t border-white/10 mt-2">
                        <Link
                            href="#join"
                            onClick={() => setMobileOpen(false)}
                            className="block w-full text-center px-4 py-3 text-sm font-semibold bg-white text-black rounded-full hover:bg-[#ffaa00] transition-colors duration-200 cursor-pointer"
                        >
                            Join the Run
                        </Link>
                    </div>
                </div>
            </motion.div>
        </>
    );
}
