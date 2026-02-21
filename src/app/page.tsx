
"use client";

import ImageSequence from "@/components/ImageSequence";
import ScrollOverlay from "@/components/ScrollOverlay";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SignupSection from "@/components/SignupSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Home() {
  const progress = useScrollProgress();

  return (
    <>
      {/* Scrollytelling hero */}
      <main className="relative w-full min-h-[500vh]">
        <ImageSequence progress={progress} />
        <ScrollOverlay />
      </main>

      {/* Below-the-fold sections */}
      <AboutSection />
      <TestimonialsSection />
      <SignupSection />
    </>
  );
}
