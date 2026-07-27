import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

const STATS = [
  { n: "01", h: "Business Lounge", s: "A premium environment for meetings & collaboration" },
  { n: "02", h: "Creative Ecosystem", s: "Strategy, branding, intelligence & consultancy, one roof" },
  { n: "03", h: "Kerala Rooted", s: "Hilite Mall, Calicut — built for India's growing businesses" },
];

export function About() {
  return (
    <section id="about" className="section">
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
          About Blank Space
        </motion.div>

        <div className="about-grid">
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={fadeUp}>
            <h2 style={{ fontSize: "clamp(28px, 3.6vw, 42px)", fontWeight: 500, lineHeight: 1.2, margin: 0 }}>
              A place where ideas evolve into businesses, and businesses grow into brands.
            </h2>

            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              style={{ marginTop: 46 }}
            >
              {STATS.map((s) => (
                <motion.div key={s.n} variants={staggerItem} className="about-stat">
                  <h4>{s.n}</h4>
                  <span>{s.h} — {s.s}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={fadeUp}
            className="about-copy"
          >
            <p>
              Blank Space is a premium Business Lounge and Creative Business Ecosystem designed
              to empower entrepreneurs, startups, professionals, freelancers, and growing businesses.
            </p>
            <p>
              We believe every successful business begins with the right environment, meaningful
              conversations, strategic thinking, and strong execution. Blank Space is built to
              provide exactly that — a place where ideas evolve into businesses and businesses
              grow into sustainable brands.
            </p>
            <p>
              More than a workspace, Blank Space is a collaborative ecosystem that connects
              business strategy, branding, market intelligence, consultancy, and innovation
              under one roof.
            </p>
            <p>
              Whether you're launching a startup, building a brand, meeting clients, or planning
              your next business move, Blank Space provides the professional environment and
              expert support you need to move forward with confidence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
