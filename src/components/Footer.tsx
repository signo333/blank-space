import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUpSoft, viewportOnce } from "../lib/motion";

export function Footer() {
  return (
    <motion.footer
      className="footer"
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUpSoft}
    >
      <div className="container footer-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Square size={11} filled />
          <span style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 13 }}>Blank Space</span>
        </div>
        <span className="micro">&copy; 2026 Blank Space. A room for whatever comes next.</span>
      </div>
    </motion.footer>
  );
}
