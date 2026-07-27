import React, { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { Cursor } from "./components/Cursor";
import { MotionOrchestrator } from "./components/MotionOrchestrator";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { VisionMission } from "./components/VisionMission";
import { Services } from "./components/Services";
import { Ecosystem } from "./components/Ecosystem";
import { Environment } from "./components/Environment";
import { WhyBlankSpace } from "./components/WhyBlankSpace";
import { WhoWeServe } from "./components/WhoWeServe";
import { CoreValues } from "./components/CoreValues";
import { Philosophy } from "./components/Philosophy";
import { Promise as PromiseSection } from "./components/Promise";
import { FinalCTA } from "./components/FinalCTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  // Buttery, inertia-based scrolling for the whole page. Every
  // whileInView animation below rides on this same smoothed scroll,
  // so entrances feel like they belong to one continuous motion
  // rather than snapping in as the native scrollbar jumps.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    let frameId = 0;

    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.16, 0.84, 0.44, 1] }}>
      <MotionOrchestrator />
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <VisionMission />
      <Services />
      <Ecosystem />
      <Environment />
      <WhyBlankSpace />
      <WhoWeServe />
      <CoreValues />
      <Philosophy />
      <PromiseSection />
      <FinalCTA />
      <Contact />
      <Footer />
    </MotionConfig>
  );
}
