import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

const ITEMS = [
  {
    t: "Space for Ideas.",
    d: "Before a business has a name, it needs a room where a thought is allowed to stay unfinished.",
  },
  {
    t: "Space for Business.",
    d: "Desks, rooms and quiet corners that get out of the way of the work you came to do.",
  },
  {
    t: "Space for Growth.",
    d: "A membership that expands with you — from one seat to a floor, without ever changing address.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8 }}
          className="eyebrow"
          style={{ marginBottom: 20 }}
        >
          <Square size={7} filled />
          Philosophy
        </motion.div>

        <motion.div
          className="philosophy-grid"
          variants={staggerContainer(0.16)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {ITEMS.map((it) => (
            <motion.div key={it.t} variants={staggerItem} className="philosophy-item">
              <motion.span
                className="philosophy-mark"
                style={{ display: "block", marginBottom: 24 }}
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={viewportOnce}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
              >
                <Square size={11} />
              </motion.span>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
