import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { EASE, viewportOnce } from "../lib/motion";

export function Philosophy() {
  return (
    <section id="philosophy" className="section philosophy-editorial" style={{ background: "var(--bg-alt)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8 }}
          style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}
        >
          <Square size={12} filled />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: EASE }}
        >
          Business is not just about working harder.
          <br />
          <em>It's about building smarter.</em>
        </motion.h2>
      </div>
    </section>
  );
}
