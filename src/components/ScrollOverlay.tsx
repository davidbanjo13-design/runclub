
"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const Section = ({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <section className={`min-h-screen flex flex-col justify-center px-6 md:px-20 ${className}`}>
        {children}
    </section>
);

export default function ScrollOverlay() {
    const shouldReduceMotion = useReducedMotion();

    const fadeInUp = {
        initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: "easeOut" as const },
        viewport: { once: false, margin: "-10%" },
    };

    return (
        <div className="relative z-10 w-full text-white pointer-events-none">
            {/* HERO — STILLNESS */}
            <Section className="items-start md:items-center text-center">
                <motion.div {...fadeInUp} className="max-w-4xl mx-auto pointer-events-auto">
                    <h1 className="font-heading text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.9]">
                        Run, <br /> your way.
                    </h1>
                    <p className="font-body text-xl md:text-2xl text-white/60 font-light mb-8">
                        No pace required. No perfection needed. Just show up.
                    </p>
                </motion.div>
            </Section>

            {/* INITIATION — MOVEMENT BEGINS */}
            <Section className="items-start">
                <motion.div
                    {...fadeInUp}
                    className="max-w-xl pointer-events-auto"
                >
                    <h2 className="font-heading text-4xl md:text-7xl font-bold tracking-tight mb-4">
                        Every run starts somewhere.
                    </h2>
                    <div className="font-body space-y-2 text-lg md:text-xl text-white/70">
                        <p>You don't need to be fast.</p>
                        <p>You don't need the gear.</p>
                        <p>You just need to begin.</p>
                    </div>
                </motion.div>
            </Section>

            {/* MOMENTUM — RHYTHM BUILDS */}
            <Section className="items-end text-right">
                <motion.div
                    {...fadeInUp}
                    className="max-w-xl pointer-events-auto"
                >
                    <h2 className="font-heading text-5xl md:text-8xl font-black tracking-tighter mb-4">
                        Keep moving.
                    </h2>
                    <div className="font-body space-y-2 text-xl md:text-2xl text-white/70">
                        <p>Find your rhythm.</p>
                        <p>One step becomes another.</p>
                        <p>And another.</p>
                    </div>
                </motion.div>
            </Section>

            {/* COMMUNITY — CONNECTION */}
            <Section className="items-center text-center">
                <motion.div
                    {...fadeInUp}
                    className="max-w-5xl mx-auto pointer-events-auto"
                >
                    <h2 className="font-heading text-5xl md:text-8xl font-bold tracking-tighter mb-8">
                        You're not running alone.
                    </h2>
                    <div className="font-body flex flex-col md:flex-row gap-8 justify-center text-xl md:text-2xl text-white/80">
                        <span>Find your pace.</span>
                        <span className="hidden md:inline text-white/30">•</span>
                        <span>Find your people.</span>
                        <span className="hidden md:inline text-white/30">•</span>
                        <span>Run together.</span>
                    </div>
                </motion.div>
            </Section>

            {/* IDENTITY — PEAK ENERGY */}
            <Section className="items-start">
                <motion.div
                    {...fadeInUp}
                    className="max-w-3xl pointer-events-auto"
                >
                    <h2 className="font-heading text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-none">
                        This is more <br /> than running.
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-body text-lg text-white/60">
                        <div className="border-t border-white/20 pt-4">It's clarity.</div>
                        <div className="border-t border-white/20 pt-4">It's discipline.</div>
                        <div className="border-t border-white/20 pt-4">It's belonging.</div>
                    </div>
                </motion.div>
            </Section>

            {/* RESOLVE — STILLNESS + CTA */}
            <Section className="items-center text-center pb-32">
                <motion.div
                    {...fadeInUp}
                    className="max-w-4xl mx-auto pointer-events-auto"
                >
                    <h2 className="font-heading text-7xl md:text-[10rem] font-black tracking-tighter mb-8 leading-none">
                        Just run.
                    </h2>
                    <p className="font-body text-2xl md:text-3xl text-white/60 mb-12">
                        We'll meet you there.
                    </p>

                    <div className="flex flex-col items-center gap-6">
                        <button
                            type="button"
                            className="cursor-pointer px-10 py-5 bg-white text-black text-xl font-bold rounded-full hover:bg-[#ffaa00] transition-colors duration-200"
                            onClick={() => document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Join the Run Club
                        </button>
                        <button
                            type="button"
                            className="cursor-pointer text-white/50 hover:text-[#ffaa00] transition-colors duration-200 text-sm uppercase tracking-widest font-body"
                            onClick={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            See upcoming runs
                        </button>
                        <p className="text-white/30 text-xs mt-8 font-body">All levels welcome.</p>
                    </div>
                </motion.div>
            </Section>
        </div>
    );
}
