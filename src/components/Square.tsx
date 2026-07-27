import React from "react";
import { motion } from "framer-motion";
import { revealClip, viewportOnce, EASE } from "../lib/motion";

interface SquareProps {
  size?: number;
  filled?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

/** The recurring brand mark: a small square, outlined or filled. */
export function Square({ size = 14, filled = false, style = {}, className = "" }: SquareProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        width: size,
        height: size,
        background: filled ? "var(--accent)" : "transparent",
        border: filled ? "none" : "1px solid var(--accent)",
        transition: "background .5s var(--ease), border-color .5s var(--ease)",
        ...style,
      }}
    />
  );
}

interface SquareRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** A square that expands from its centre to frame whatever sits
 * inside it, once it enters the viewport. This is the site's
 * signature transition, reused across sections instead of a
 * generic fade. */
export function SquareReveal({ children, delay = 0, className = "", style = {} }: SquareRevealProps) {
  return (
    <motion.div
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
      variants={revealClip}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
