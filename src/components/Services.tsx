import React from "react";
import { motion } from "framer-motion";
import { Square } from "./Square";
import { fadeUp, viewportOnce } from "../lib/motion";

const SERVICES = [
  { n: "01", t: "Business Lounge", d: "A premium environment designed for meetings, discussions, planning, networking, and professional collaboration." },
  { n: "02", t: "Business Consultancy", d: "Helping businesses make better decisions through strategy, planning, execution, and growth consulting." },
  { n: "03", t: "Branding & Marketing", d: "Creating memorable brands through identity design, advertising, digital marketing, and creative communication." },
  { n: "04", t: "Creative Workspace", d: "A professional workspace for entrepreneurs, freelancers, consultants, creators, and remote professionals." },
  { n: "05", t: "Business Intelligence", d: "Providing research, insights, market understanding, and data-driven strategies for smarter business decisions." },
  { n: "06", t: "Networking & Collaboration", d: "Connecting businesses, professionals, investors, creators, and startups to create new opportunities." },
];

export function Services() {
  return (
    <section id="services" className="section">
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
            Services
          </div>
          <h2>Everything a growing business needs, under one roof.</h2>
        </motion.div>

        <div className="card-grid">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.n}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.012 }}
              whileTap={{ scale: 0.995 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 0.84, 0.44, 1] }}
              data-cursor-hover
            >
              <span className="num">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
