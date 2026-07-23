import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Square } from "./Square";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/motion";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <motion.div initial="hidden" whileInView="show" viewport={viewportOnce} variants={fadeUp}>
            <div className="eyebrow" style={{ marginBottom: 20 }}>
              <Square size={7} filled />
              Get In Touch
            </div>
            <h2 className="contact-h">
              Ready when
              <br />
              you are.
            </h2>
            <p className="hero-sub" style={{ marginTop: 22 }}>
              Tell us what the work needs. We'll tell you which room fits it.
            </p>
            <div className="contact-info">
              <div>
                <span className="micro">Email</span>
                <p>hello@blankspace.co</p>
              </div>
              <div>
                <span className="micro">Visit</span>
                <p>14 Marine Parade, Thiruvananthapuram</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.1)}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="contact-form"
          >
            {!sent ? (
              <>
                <motion.label variants={staggerItem}>
                  Name
                  <input required type="text" placeholder="Your name" />
                </motion.label>
                <motion.label variants={staggerItem}>
                  Email
                  <input required type="email" placeholder="you@company.com" />
                </motion.label>
                <motion.label variants={staggerItem}>
                  What are you looking for?
                  <textarea rows={3} placeholder="A desk, a room, a floor..." />
                </motion.label>
                <motion.button
                  variants={staggerItem}
                  type="submit"
                  className="btn-gold"
                  data-cursor-hover
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  style={{ marginTop: 10 }}
                >
                  Send Enquiry <ArrowRight size={15} />
                </motion.button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{ padding: "40px 0" }}
              >
                <Square size={16} filled style={{ marginBottom: 18 }} />
                <p style={{ fontSize: 19 }}>Received. We'll reply within one business day.</p>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
