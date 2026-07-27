import React, { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Square } from "./Square";
import { EASE } from "../lib/motion";

const WORDS = ["Business", "Lounge."];
const WORDS2 = ["Creative", "Business", "Ecosystem."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 80, damping: 20 });
  const smy = useSpring(my, { stiffness: 80, damping: 20 });
  const glow = useTransform([smx, smy], ([a, b]: number[]) =>
    `radial-gradient(700px circle at ${a * 100}% ${b * 100}%, rgba(245,245,244,0.06), transparent 55%)`
  );

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth);
        my.set(e.clientY / window.innerHeight);
      }}
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <motion.div className="hero-bg" style={{ y: bgY }}>
        <img src="/images/lounge-3.jpeg" alt="Blank Space Business Lounge interior" />
      </motion.div>

      <motion.div style={{ position: "absolute", inset: "-10%", background: glow }} />

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}
        style={{
          position: "absolute",
          top: "14%",
          left: "8%",
          width: 120,
          height: 120,
          border: "1px solid var(--line-strong)",
        }}
        className="hero-frame"
      />

      <motion.div style={{ y, opacity }} className="container">
        <motion.img
          src="/logo/logo-white.svg"
          alt="Blank Space"
          className="hero-logo"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="eyebrow"
          style={{ marginBottom: 24 }}
        >
          <Square size={7} filled /> Hilite Mall, Calicut · Kerala
        </motion.div>

        <h1 className="hero-h1">
          {WORDS.map((w, i) => (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.28em" }}>
              <motion.span
                style={{ display: "inline-block" }}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.09 }}
              >
                {w}
              </motion.span>
            </span>
          ))}
          <br />
          {WORDS2.map((w, i) => (
            <span key={w} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.28em" }}>
              <motion.span
                style={{ display: "inline-block", color: "var(--text-faint)" }}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.4 + i * 0.09 }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.85 }}
          className="hero-sub"
        >
          Where ideas become businesses, businesses become brands, and brands become ecosystems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.0 }}
          style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 42, flexWrap: "wrap" }}
        >
          <motion.a
            href="#ecosystem"
            className="btn-solid"
            data-cursor-hover
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
          >
            Explore Ecosystem <ArrowRight size={15} />
          </motion.a>
          <motion.a
            href="#contact"
            className="btn-line"
            data-cursor-hover
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
          >
            Contact Us
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1.2, ease: EASE }}
        style={{ position: "absolute", bottom: 40, left: 0, right: 0 }}
        className="container"
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span className="micro">Scroll</span>
          <span className="micro">Work · Meet · Connect</span>
        </div>
      </motion.div>
    </section>
  );
}
