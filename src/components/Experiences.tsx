import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Square, SquareReveal } from "./Square";
import { SpacePlate } from "./SpacePlate";
import { fadeUp, viewportOnce } from "../lib/motion";

const ROWS = [
  {
    name: "The Studio",
    tag: "Focused, solitary work",
    copy: "A single desk, good light and no interruption. Built for the hours when the work needs you alone.",
  },
  {
    name: "The Table",
    tag: "Collaborative sessions",
    copy: "Long tables and short distances. Where a plan gets argued into something better.",
  },
  {
    name: "The Room",
    tag: "Private offices & boardrooms",
    copy: "A door that closes. For the conversations, and the companies, that need one.",
  },
  {
    name: "The Commons",
    tag: "Community & events",
    copy: "The open floor — where the people who don't yet know each other, do.",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="section" style={{ background: "var(--bg-alt)" }}>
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
            Experiences
          </div>
          <h2>Four ways to use a room.</h2>
        </motion.div>

        {ROWS.map((r, i) => (
          <div key={r.name} className={`exp-row ${i % 2 === 1 ? "reverse" : ""}`}>
            <SquareReveal className="exp-visual">
              <SpacePlate variant={i} />
            </SquareReveal>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              variants={fadeUp}
              className="exp-copy"
            >
              <span className="micro">{r.tag}</span>
              <h3>{r.name}</h3>
              <p>{r.copy}</p>
              <motion.a
                href="#contact"
                className="text-link"
                data-cursor-hover
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
              >
                Reserve this space <ArrowUpRight size={13} />
              </motion.a>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
