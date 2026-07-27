import React from "react";
import { motion } from "framer-motion";
import { viewportOnce } from "../lib/motion";

export function VisionMission() {
  return (
    <section className="section" style={{ background: "var(--bg-alt)", paddingTop: 0, paddingBottom: 0 }}>
      <div className="container" style={{ padding: "150px 6vw" }}>
        <div className="vm-grid">
          <motion.div
            className="vm-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9 }}
          >
            <span className="micro">Vision</span>
            <p>
              To become one of India's leading creative business ecosystems by building an
              environment where entrepreneurs, innovators, and businesses can collaborate,
              create, and grow together.
            </p>
          </motion.div>
          <motion.div
            className="vm-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, delay: 0.12 }}
          >
            <span className="micro">Mission</span>
            <p>
              Our mission is to help businesses start smarter, grow stronger, and build
              sustainable success through strategic thinking, creative execution,
              collaboration, and professional business support.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
