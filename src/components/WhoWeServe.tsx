import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

const AUDIENCE = [
  "Entrepreneurs",
  "Startups",
  "Freelancers",
  "Consultants",
  "Small Businesses",
  "Corporate Teams",
  "Creative Professionals",
  "Investors",
  "Business Owners",
];

export function WhoWeServe() {
  return (
    <section className="section" style={{ background: "var(--bg-alt)" }}>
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
            Who We Serve
          </div>
          <h2>Built for anyone building something.</h2>
        </motion.div>

        <motion.div
          className="serve-grid"
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {AUDIENCE.map((a) => (
            <motion.span
              key={a}
              variants={staggerItem}
              whileHover={{ y: -5, scale: 1.025 }}
              whileTap={{ scale: 0.98 }}
              className="serve-chip"
              data-cursor-hover
            >
              {a}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
