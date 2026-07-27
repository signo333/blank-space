import React from "react";
import { motion } from "framer-motion";
import { fadeUpSoft, viewportOnce } from "../lib/motion";

export function Footer() {
  return (
    <motion.footer
      className="footer"
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={fadeUpSoft}
    >
      <div className="container footer-inner">
        <a href="#top" data-cursor-hover>
          <img src="/logo/logo-white.svg" alt="Blank Space" className="footer-logo" />
        </a>

        <nav className="footer-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#ecosystem">Ecosystem</a>
          <a href="#contact">Contact</a>
          <a href="https://www.instagram.com/blank_spacein/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.facebook.com/profile.php?id=61592131216993" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </nav>

        <span className="micro">&copy; 2026 Blank Space. Work. Meet. Build. Grow.</span>
      </div>
    </motion.footer>
  );
}
