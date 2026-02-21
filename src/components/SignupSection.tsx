
"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10%" },
};

// Inline SVG checkmark icon (Heroicons-style)
function CheckIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="w-12 h-12 text-[#ffaa00] mx-auto mb-4"
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    );
}

export default function SignupSection() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Replace with your real submission logic (e.g. API call, mailto, Formspree)
        setSubmitted(true);
    };

    return (
        <section
            id="join"
            className="relative bg-[#050505] text-white px-6 md:px-20 py-32 md:py-48 overflow-hidden"
        >
            {/* Ambient glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
                style={{
                    background:
                        "radial-gradient(ellipse at center, #ffaa00 0%, transparent 70%)",
                }}
            />

            <div className="max-w-5xl mx-auto relative">
                {/* Header */}
                <motion.p
                    {...fadeUp}
                    transition={{ duration: 0.6 }}
                    className="font-body text-xs uppercase tracking-[0.3em] text-[#ffaa00]/70 mb-6"
                >
                    Get involved
                </motion.p>
                <motion.h2
                    {...fadeUp}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="font-heading text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-6"
                >
                    Run with us.
                </motion.h2>
                <motion.p
                    {...fadeUp}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="font-body text-white/50 text-xl md:text-2xl mb-16 max-w-xl"
                >
                    Drop your details below. We'll let you know where we're running next — no commitment, no pressure.
                </motion.p>

                {submitted ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        role="status"
                        aria-live="polite"
                        className="rounded-2xl border border-white/20 bg-white/[0.04] p-12 text-center"
                    >
                        <CheckIcon />
                        <h3 className="font-heading text-3xl font-bold tracking-tight mb-3">
                            You're in.
                        </h3>
                        <p className="font-body text-white/50 text-lg">
                            We'll be in touch with the next run details. See you out there.
                        </p>
                    </motion.div>
                ) : (
                    <motion.form
                        {...fadeUp}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        onSubmit={handleSubmit}
                        className="grid md:grid-cols-2 gap-6"
                    >
                        {/* Name */}
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="name"
                                className="font-body text-xs uppercase tracking-widest text-white/40"
                            >
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                required
                                placeholder="Your name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData((f) => ({ ...f, name: e.target.value }))
                                }
                                className="font-body bg-white/5 border border-white/15 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#ffaa00]/50 focus:bg-white/[0.08] transition-all duration-200 text-base"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="email"
                                className="font-body text-xs uppercase tracking-widest text-white/40"
                            >
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData((f) => ({ ...f, email: e.target.value }))
                                }
                                className="font-body bg-white/5 border border-white/15 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#ffaa00]/50 focus:bg-white/[0.08] transition-all duration-200 text-base"
                            />
                        </div>

                        {/* Message — full width */}
                        <div className="md:col-span-2 flex flex-col gap-2">
                            <label
                                htmlFor="message"
                                className="font-body text-xs uppercase tracking-widest text-white/40"
                            >
                                Anything you'd like to say{" "}
                                <span className="text-white/20">(optional)</span>
                            </label>
                            <textarea
                                id="message"
                                rows={4}
                                placeholder="First timer, nervous about pace, just moved to the city…"
                                value={formData.message}
                                onChange={(e) =>
                                    setFormData((f) => ({ ...f, message: e.target.value }))
                                }
                                className="font-body bg-white/5 border border-white/15 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#ffaa00]/50 focus:bg-white/[0.08] transition-all duration-200 text-base resize-none"
                            />
                        </div>

                        {/* Submit */}
                        <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                            <button
                                type="submit"
                                className="cursor-pointer group relative px-10 py-5 bg-white text-black text-base font-bold rounded-full hover:bg-[#ffaa00] active:scale-95 transition-colors duration-200 overflow-hidden"
                            >
                                <span className="relative z-10 font-body">Join the Run Club</span>
                            </button>
                            <p className="font-body text-white/30 text-sm">
                                All levels. Free to join. Always welcoming.
                            </p>
                        </div>
                    </motion.form>
                )}

                {/* Footer note */}
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-24 pt-10 border-t border-white/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-white/30 text-sm"
                >
                    <span className="font-heading font-bold tracking-tighter text-white/50 uppercase text-xs">
                        RUN CLUB
                    </span>
                    <span className="font-body">© {new Date().getFullYear()} · Built on community, powered by miles.</span>
                    <span className="font-body text-white/20">Website created by{" "}
                        <a href="https://dbinnovates.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffaa00] transition-colors duration-200">dbinnovates</a>
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
