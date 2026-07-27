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
              Tell us what your business needs. We'll tell you which part of the ecosystem fits it.
            </p>

            <div style={{ marginTop: 46 }}>
              <div className="contact-block">
                <span className="micro">Phone</span>
                <a href="tel:+919778726557">+91 97787 26557</a>
                <a href="tel:+919745599464">+91 97455 99464</a>
                <a href="tel:+919946494049">+91 99464 94049</a>
              </div>
              <div className="contact-block">
                <span className="micro">Website &amp; Email</span>
                <a href="https://www.blnkspace.in" target="_blank" rel="noreferrer">www.blnkspace.in</a>
                <a href="mailto:blnkspace.in@gmail.com">blnkspace.in@gmail.com</a>
              </div>
              <div className="contact-block">
                <span className="micro">Address</span>
                <p>
                  Blank Space Business Lounge
                  <br />
                  Hilite Mall Calicut, Wayanad
                  <br />
                  Kerala – 673579, India
                </p>
              </div>
              <div className="contact-block">
                <span className="micro">Follow</span>
                <div className="social-row">
                  <a href="https://www.instagram.com/blank_spacein/" target="_blank" rel="noreferrer" data-cursor-hover>
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61592131216993"
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-hover
                  >
                    Facebook
                  </a>
                </div>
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
                  <textarea rows={3} placeholder="Business lounge, consultancy, branding..." />
                </motion.label>
                <motion.button
                  variants={staggerItem}
                  type="submit"
                  className="btn-solid"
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
