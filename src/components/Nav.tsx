import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Square } from "./Square";
import { EASE, staggerContainer, staggerItem } from "../lib/motion";

const LINKS = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Experiences", href: "#experiences" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.2 }}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "26px 6vw" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }} data-cursor-hover>
          <Square size={12} filled />
          <span style={{ fontSize: 14, letterSpacing: "0.14em", textTransform: "uppercase" }}>Blank Space</span>
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 36 }} className="nav-links">
          {LINKS.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} data-cursor-hover className="nav-link">
              {l.label}
            </a>
          ))}
          <a href="#contact" data-cursor-hover className="nav-cta">
            Enquire
          </a>
        </nav>

        <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Menu" data-cursor-hover>
          <Square size={10} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={staggerContainer(0.06)}
            style={{ overflow: "hidden", marginTop: 20 }}
          >
            {LINKS.map((l) => (
              <motion.a
                key={l.href}
                variants={staggerItem}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{ display: "block", padding: "14px 0", borderTop: "1px solid var(--line)", fontSize: 20 }}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
