import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUp, viewportOnce } from "../lib/motion";

const ROWS = [
  { n: "01", t: "We don't simply offer office space.", d: "We create opportunities." },
  { n: "02", t: "We don't just build brands.", d: "We build businesses." },
  { n: "03", t: "We don't only provide services.", d: "We become part of your growth journey." },
];

export function Promise() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: 20 }}
        >
          <Square size={7} filled />
          Our Promise
        </motion.div>

        <div className="promise-list">
          {ROWS.map((r, i) => (
            <motion.div
              key={r.n}
              className="promise-row"
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              variants={fadeUp}
              whileHover={{ x: 8 }}
              transition={{ delay: i * 0.08 }}
              data-cursor-hover
            >
              <span className="num">{r.n}</span>
              <div>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
