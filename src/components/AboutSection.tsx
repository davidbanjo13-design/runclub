
"use client";

import { motion } from "framer-motion";

const stats = [
    { value: "800+", label: "Members" },
    { value: "3×", label: "Weekly runs" },
    { value: "All", label: "Paces welcome" },
];

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10%" },
};

export default function AboutSection() {
    return (
        <section
            id="about"
            className="relative bg-[#050505] text-white px-6 md:px-20 py-32 md:py-48 overflow-hidden"
        >
            {/* subtle grain overlay */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "200px",
                }}
            />

            <div className="max-w-6xl mx-auto">
                {/* Eyebrow */}
                <motion.p
                    {...fadeUp}
                    transition={{ duration: 0.6 }}
                    className="font-body text-xs uppercase tracking-[0.3em] text-[#ffaa00]/70 mb-6"
                >
                    Who we are
                </motion.p>

                {/* Headline */}
                <motion.h2
                    {...fadeUp}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="font-heading text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-12 max-w-4xl"
                >
                    Just a community that runs.
                </motion.h2>

                {/* Body */}
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        {...fadeUp}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="font-body space-y-6 text-white/60 text-lg md:text-xl leading-relaxed"
                    >
                        <p>
                            We didn't start as a brand. We started as a group of people who wanted to feel better — physically, mentally, and socially.
                        </p>
                        <p>
                            No coaches barking splits. No entry fee. No judgement for walking the last kilometre. Just people showing up, side by side, and making life a little bit better one run at a time.
                        </p>
                        <p className="text-white/80 font-medium">
                            That's all we'll ever be — and we think that's everything.
                        </p>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        {...fadeUp}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="grid grid-cols-3 gap-6"
                    >
                        {stats.map(({ value, label }) => (
                            <div key={label} className="border-t border-white/20 pt-6">
                                <p className="font-heading text-4xl md:text-5xl font-bold tracking-tighter text-white mb-1">
                                    {value}
                                </p>
                                <p className="font-body text-sm text-white/40 uppercase tracking-widest">
                                    {label}
                                </p>
                            </div>
                        ))}

                        {/* Mission card */}
                        <div className="col-span-3 mt-6 rounded-2xl border border-white/20 bg-white/[0.04] p-8 backdrop-blur-sm">
                            <p className="font-body text-2xl font-semibold leading-snug text-white/90">
                                "We're determined to make people's lives better — one run, one conversation, one Sunday morning at a time."
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
