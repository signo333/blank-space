import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Square } from "./Square";
import { fadeUp, viewportOnce } from "../lib/motion";

const BRANDS = [
  { name: "Monaliza Communications", d: "Branding, Advertising & Creative Solutions" },
  { name: "WDN", d: "Business Research & Market Intelligence" },
  { name: "NOXX", d: "Security & Smart Protection Solutions" },
  { name: "tasB", d: "Business Strategy & Consultancy" },
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="section" style={{ background: "var(--bg-alt)" }}>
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
            Business Ecosystem
          </div>
          <h2>Four brands. One connected ecosystem.</h2>
          <p>Each part of Blank Space's ecosystem works independently — and together — to
          give every business the support it needs to grow.</p>
        </motion.div>

        <div className="eco-grid">
          {BRANDS.map((b, i) => (
            <motion.div
              key={b.name}
              className="eco-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.015 }}
              whileTap={{ scale: 0.995 }}
              data-cursor-hover
            >
              <div>
                <Square size={10} className="square-mark" />
                <h3>{b.name}</h3>
                <p>{b.d}</p>
              </div>
              <ArrowUpRight size={16} style={{ marginTop: 24, color: "var(--text-faint)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
