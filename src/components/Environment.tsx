import React from "react";
import { motion } from "framer-motion";
import { Square, SquareReveal } from "./Square";
import { SpacePlate } from "./SpacePlate";
import { fadeUp, viewportOnce } from "../lib/motion";

const PLATES = ["Light.", "Silence.", "Material.", "Detail."];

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
          {PLATES.map((cap, i) => (
            <SquareReveal key={cap} delay={i * 0.1} className={`env-plate env-${i}`}>
              <SpacePlate variant={i} />
              <motion.span
                className="env-cap"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              >
                {cap}
              </motion.span>
            </SquareReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
