import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Square } from "./Square";
import { EASE, fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

const WORDS = [
  { w: "Connect", d: "Shared floors put you one conversation away from your next collaborator, client, or hire." },
  { w: "Create", d: "Rooms with nothing to prove, so the work in them can." },
  { w: "Meet", d: "Boardrooms, call rooms and tables sized for two people or twenty." },
  {
    w: "Build",
    d: "A membership designed to hold a one-person idea and a fifty-person company, at different points in the same year.",
  },
  { w: "Grow", d: "More desks, more rooms, more floor — without a single change of address." },
];

export function WhyUs() {
  const [active, setActive] = useState(0);

  return (
    <section id="why-us" className="section" style={{ background: "var(--bg-alt)" }}>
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
          <h2>Five reasons the room is never really empty.</h2>
        </motion.div>

        <div className="why-grid">
          <motion.div
            className="why-words"
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {WORDS.map((it, i) => (
              <motion.button
                key={it.w}
                variants={staggerItem}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`why-word ${active === i ? "active" : ""}`}
                data-cursor-hover
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
              >
                <motion.span
                  animate={{ scale: active === i ? 1.15 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Square size={9} filled={active === i} />
                </motion.span>
                {it.w}
              </motion.button>
            ))}
          </motion.div>

          <div className="why-detail">
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {WORDS[active].d}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
