import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { personalInfo } from "../data/portfolioData";

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="contact-card spotlight-card reveal-on-scroll">
          <div className="contact-main-col">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">
              Open to Software, Android, Frontend, and Full-Stack roles
            </h2>
            <p className="section-subtitle">
              If you are hiring or looking for an engineer to build and lead web or mobile products, feel free to reach out directly.
            </p>

            <div className="contact-actions-row">
              <a
                href={`mailto:${personalInfo.email}?subject=Opportunity%20for%20Sham%20R`}
                className="btn-primary"
              >
                <Mail size={16} />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                className="btn-secondary"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? "Email Copied" : personalInfo.email}</span>
              </button>

              {onOpenResume && (
                <button
                  type="button"
                  className="btn-text-link"
                  onClick={onOpenResume}
                >
                  <FileText size={15} />
                  <span>View Resume</span>
                </button>
              )}
            </div>
          </div>

          <div className="contact-details-col">
            <div className="contact-detail-item">
              <span className="detail-label">
                <MapPin size={13} />
                <span>Location</span>
              </span>
              <span className="detail-value">{personalInfo.location}</span>
            </div>
            <div className="contact-detail-item">
              <span className="detail-label">
                <Phone size={13} />
                <span>Phone</span>
              </span>
              <span className="detail-value">{personalInfo.phone}</span>
            </div>
            <div className="contact-detail-item">
              <span className="detail-label">
                <Globe size={13} />
                <span>Profiles</span>
              </span>
              <div className="contact-social-links">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
