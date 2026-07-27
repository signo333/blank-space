import React from "react";
import { motion } from "framer-motion";
import { Square, SquareReveal } from "./Square";
import { fadeUp, viewportOnce } from "../lib/motion";

const PLATES = [
  { img: "/images/lounge-1.jpeg", cap: "The Boardroom." },
  { img: "/images/lounge-2.jpeg", cap: "The Lounge." },
  { img: "/images/lounge-3.jpeg", cap: "Detail." },
  { img: "/images/brand-collage.jpeg", cap: "Identity." },
];

export function Environment() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div className="eyebrow">
            <Square size={7} filled />
            The Environment
          </div>
          <h2>Nothing in the room speaks louder than the work.</h2>
        </motion.div>

        <div className="env-grid">
          {PLATES.map((p, i) => (
            <SquareReveal key={p.cap} delay={i * 0.1} className={`env-plate env-${i}`}>
              <img src={p.img} alt={p.cap} loading="lazy" />
              <motion.span
                className="env-cap"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              >
                {p.cap}
              </motion.span>
            </SquareReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
