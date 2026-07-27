import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

const ITEMS = [
  "Premium Business Lounge",
  "Professional Meeting Space",
  "Creative Business Ecosystem",
  "Business Strategy",
  "Branding & Marketing",
  "Market Intelligence",
  "Consultancy",
  "Networking Opportunities",
  "Creative Workspace",
  "Growth-Focused Environment",
];

export function WhyBlankSpace() {
  return (
    <section id="why-us" className="section">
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
            Why Blank Space
          </div>
          <h2>Ten reasons businesses choose to build here.</h2>
        </motion.div>

        <motion.div
          className="why-grid"
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {ITEMS.map((it) => (
            <motion.div
              key={it}
              variants={staggerItem}
              whileHover={{ x: 8 }}
              whileTap={{ scale: 0.995 }}
              className="why-item"
              data-cursor-hover
            >
              <Square size={8} />
              {it}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
