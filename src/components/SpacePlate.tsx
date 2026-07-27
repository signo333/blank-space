import React from "react";
import { motion } from "framer-motion";

/** Abstract "environment" compositions built from squares, lines and
 * gradient — the brand's own visual language, used in place of stock
 * photography so every image on the site still reads as "Blank Space". */
export function SpacePlate({ variant = 0 }: { variant?: number }) {
  const plates = [
    // Light
    <>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 90% at 20% 15%, rgba(245,245,244,0.14), transparent 60%)" }} />
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 0.84, 0.44, 1], delay: 0.15 }}
        style={{ position: "absolute", top: "18%", left: "14%", width: "34%", height: "34%", border: "1px solid rgba(245,245,244,0.22)" }}
      />
      <div style={{ position: "absolute", bottom: "16%", right: "18%", width: 10, height: 10, background: "var(--accent)" }} />
    </>,
    // Silence
    <>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(155deg, rgba(22,22,22,0.5), rgba(10,10,10,0.92))" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", width: "46%", height: "46%", transform: "translate(-50%,-50%)", border: "1px solid rgba(245,245,244,0.22)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", width: "22%", height: "22%", transform: "translate(-50%,-50%)", background: "rgba(245,245,244,0.06)" }} />
    </>,
    // Material
    <>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(115deg, rgba(245,245,244,0.04) 0 2px, transparent 2px 34px)" }} />
      <div style={{ position: "absolute", top: "22%", right: "16%", width: "38%", height: "56%", background: "linear-gradient(180deg, rgba(245,245,244,0.1), transparent)" }} />
    </>,
    // Detail
    <>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(90% 70% at 80% 80%, rgba(245,245,244,0.1), transparent 60%)" }} />
      <div style={{ position: "absolute", top: "30%", left: "30%", width: 8, height: 8, background: "var(--accent)" }} />
      <div style={{ position: "absolute", top: "30%", left: "30%", width: "40%", height: 1, background: "rgba(245,245,244,0.18)" }} />
      <div style={{ position: "absolute", top: "30%", left: "70%", width: 1, height: "40%", background: "rgba(245,245,244,0.18)" }} />
    </>,
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--surface)" }}>
      {plates[variant % plates.length]}
    </div>
  );
}
