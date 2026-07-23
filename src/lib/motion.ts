import { Variants } from "framer-motion";

/** Single easing curve used everywhere so every animation feels
 * like part of the same motion system. */
export const EASE: [number, number, number, number] = [0.16, 0.84, 0.44, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

export const fadeUpSoft: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

/** Stagger container — wraps a group of children so they reveal in
 * sequence rather than all at once. Use with `staggerItem` children. */
export const staggerContainer = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export const revealClip: Variants = {
  hidden: { clipPath: "inset(48% 48% 48% 48%)" },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease: EASE },
  },
};

export const viewportOnce = { once: true, margin: "-80px" as const };

export const springSoft = { type: "spring" as const, stiffness: 260, damping: 28 };
export const springSnappy = { type: "spring" as const, stiffness: 380, damping: 32 };
