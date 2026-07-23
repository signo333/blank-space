import React, { useEffect } from "react";
import Lenis from "lenis";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Philosophy } from "./components/Philosophy";
import { Experiences } from "./components/Experiences";
import { Environment } from "./components/Environment";
import { WhyUs } from "./components/WhyUs";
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

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <>
      <Cursor />
      <Nav />
      <Hero />
      <Philosophy />
      <Experiences />
      <Environment />
      <WhyUs />
      <Contact />
      <Footer />
    </>
  );
}
