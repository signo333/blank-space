import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, viewportOnce } from "../lib/motion";

const WORDS = ["Work.", "Meet.", "Build.", "Grow."];

export function FinalCTA() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % WORDS.length), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="section cta-section" style={{ background: "var(--bg-alt)" }}>
      <div className="container">
        <motion.h2 initial="hidden" whileInView="show" viewport={viewportOnce} variants={fadeUp}>
          Ready to Build Something Bigger?
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          Whether you're starting a new venture, growing your company, or looking for a
          professional business environment, Blank Space is here to support your journey.
        </motion.p>

        <div className="cta-words">
          {WORDS.map((w, i) => (
            <span key={w} className={`cta-word ${active === i ? "active" : ""}`}>
              {w}
            </span>
          ))}
        </div>

        <motion.div
          className="cta-buttons"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <motion.a
            href="#contact"
            className="btn-solid"
            data-cursor-hover
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
          >
            Contact Us <ArrowRight size={15} />
          </motion.a>
          <motion.a
            href="#ecosystem"
            className="btn-line"
            data-cursor-hover
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
          >
            Explore Ecosystem
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
