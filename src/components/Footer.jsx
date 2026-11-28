import React from "react";
import { ArrowUp } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-brand">Sham R</span>
          <span className="footer-copy">
            © {CURRENT_YEAR} Sham R · Coimbatore, India
          </span>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <button type="button" className="footer-btn-link" onClick={onOpenResume}>
            Resume
          </button>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
