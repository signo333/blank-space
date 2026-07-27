import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

const VALUES = [
  { t: "Innovation", d: "Fresh thinking applied to real business problems." },
  { t: "Integrity", d: "Honest counsel, even when it isn't the easy answer." },
  { t: "Collaboration", d: "Growth happens faster in the right room, together." },
  { t: "Creativity", d: "Ideas that make a business memorable, not just visible." },
  { t: "Excellence", d: "A standard we hold ourselves to on every engagement." },
];

export function CoreValues() {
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
            Core Values
          </div>
          <h2>What every engagement is built on.</h2>
        </motion.div>

        <motion.div
          className="values-grid"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {VALUES.map((v) => (
            <motion.div
              key={v.t}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              className="value-item"
              data-cursor-hover
            >
              <motion.span
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={viewportOnce}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
              >
                <Square size={11} />
              </motion.span>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
