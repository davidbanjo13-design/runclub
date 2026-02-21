
"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// --- Types ---
interface Testimonial {
    text: string;
    name: string;
    detail: string;
}

// --- Run Club testimonial data (no face cards) ---
const testimonials: Testimonial[] = [
    {
        text: "I hadn't run in ten years. My first session I walked half of it. Nobody cared — they waited at the end and cheered. I've been coming back every week since.",
        name: "Sarah M.",
        detail: "Member since 2023 · 5K → Half Marathon",
    },
    {
        text: "I moved cities and knew nobody. Run Club was the first place that felt like home. Running is almost secondary at this point — the people are everything.",
        name: "James O.",
        detail: "Member since 2022 · Dublin",
    },
    {
        text: "My therapist told me to get outside more. I came for the endorphins and stayed for the 8am coffee chats after. Genuinely changed my mental health.",
        name: "Niamh K.",
        detail: "Member since 2024 · Runs 3× a week",
    },
    {
        text: "I run a 9-minute mile and nobody has ever made me feel slow. That matters more than any medal.",
        name: "Tom B.",
        detail: "Member since 2023 · Cork",
    },
    {
        text: "We organised a charity 10K and raised €12,000 between us. I couldn't have done anything like that on my own. This club gives you something bigger than yourself.",
        name: "Aoife R.",
        detail: "Member since 2021 · Club Ambassador",
    },
    {
        text: "The Sunday long runs changed my life. 90 minutes with no phone, no work, no stress — just legs and conversation. I look forward to it all week.",
        name: "Ciarán D.",
        detail: "Member since 2022 · Marathon finisher",
    },
    {
        text: "I signed up thinking it would help me lose weight. Turns out I just found my people. The weight stuff sorted itself out eventually.",
        name: "Leah F.",
        detail: "Member since 2023 · Dublin",
    },
    {
        text: "No pressure, no performance culture. Just show up, move your body, and laugh with strangers who become friends. That's the whole thing.",
        name: "Rónán S.",
        detail: "Member since 2021 · Weekly regular",
    },
    {
        text: "After a rough year, Run Club was the routine that kept me grounded. Sometimes a 5K with good company is the best therapy going.",
        name: "Emma C.",
        detail: "Member since 2024 · Beginner runner",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

// --- Scrolling column sub-component ---
const TestimonialsColumn = ({
    className,
    testimonials,
    duration = 10,
    reducedMotion = false,
}: {
    className?: string;
    testimonials: Testimonial[];
    duration?: number;
    reducedMotion?: boolean;
}) => (
    <div className={className}>
        <motion.ul
            animate={reducedMotion ? {} : { translateY: "-50%" }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop",
            }}
            className="flex flex-col gap-6 pb-6 list-none m-0 p-0"
        >
            {(reducedMotion ? [0] : [0, 1]).map((dupIndex) => (
                <React.Fragment key={dupIndex}>
                    {testimonials.map(({ text, name, detail }, i) => (
                        <li
                            key={`${dupIndex}-${i}`}
                            aria-hidden={dupIndex === 1 ? "true" : "false"}
                            tabIndex={dupIndex === 1 ? -1 : 0}
                            className="p-8 rounded-2xl border border-white/20 bg-white/[0.03] backdrop-blur-sm max-w-xs w-full cursor-default select-none group hover:border-[#ffaa00]/40 hover:bg-white/[0.07] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#ffaa00]/30"
                        >
                            <blockquote className="m-0 p-0">
                                {/* Quote mark */}
                                <span
                                    aria-hidden
                                    className="block text-4xl font-serif text-[#ffaa00]/30 leading-none mb-3 select-none"
                                >
                                    "
                                </span>
                                <p className="font-body text-white/70 leading-relaxed font-normal m-0 text-sm md:text-base group-hover:text-white/90 transition-colors duration-300">
                                    {text}
                                </p>
                                <footer className="mt-6 pt-5 border-t border-white/15">
                                    <cite className="font-body block font-semibold not-italic tracking-tight text-white/90 text-sm">
                                        {name}
                                    </cite>
                                    <span className="font-body block text-xs text-white/40 mt-0.5 tracking-wide">
                                        {detail}
                                    </span>
                                </footer>
                            </blockquote>
                        </li>
                    ))}
                </React.Fragment>
            ))}
        </motion.ul>
    </div>
);

// --- Main section ---
export default function TestimonialsSection() {
    const shouldReduceMotion = useReducedMotion() ?? false;

    return (
        <section
            id="stories"
            aria-labelledby="testimonials-heading"
            className="relative bg-[#0a0a0c] text-white py-32 md:py-48 overflow-hidden"
        >
            <div className="container px-6 md:px-20 mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 1.0, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center max-w-xl mx-auto mb-20 text-center"
                >
                    {/* Eyebrow pill */}
                    <div className="font-body border border-[#ffaa00]/30 py-1 px-4 rounded-full text-xs font-semibold tracking-[0.2em] uppercase text-[#ffaa00]/70 bg-[#ffaa00]/[0.06] mb-6">
                        From our members
                    </div>

                    <h2
                        id="testimonials-heading"
                        className="font-heading text-5xl md:text-7xl font-bold tracking-tighter leading-none text-white mb-5"
                    >
                        Real people.{" "}
                        <span className="text-[#ffaa00]/60">Real runs.</span>
                    </h2>
                    <p className="font-body text-white/50 text-lg leading-relaxed max-w-sm">
                        All levels. All paces. All welcome. Here's what the community says.
                    </p>
                </motion.div>

                {/* Scrolling columns with fade mask */}
                <div
                    className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] max-h-[740px] overflow-hidden"
                    role="region"
                    aria-label="Scrolling member testimonials"
                >
                    <TestimonialsColumn testimonials={firstColumn} duration={18} reducedMotion={shouldReduceMotion} />
                    <TestimonialsColumn
                        testimonials={secondColumn}
                        className="hidden md:block"
                        duration={22}
                        reducedMotion={shouldReduceMotion}
                    />
                    <TestimonialsColumn
                        testimonials={thirdColumn}
                        className="hidden lg:block"
                        duration={20}
                        reducedMotion={shouldReduceMotion}
                    />
                </div>
            </div>
        </section>
    );
}
