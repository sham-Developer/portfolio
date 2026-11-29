import React, { useState } from "react";
import { Award, Briefcase, CheckCircle2, ChevronDown, GraduationCap } from "lucide-react";
import { personalInfo, experience, education, certifications } from "../data/portfolioData";

export default function AboutExperience() {
  const [expandedRole, setExpandedRole] = useState(0);

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-down">
          <span className="section-eyebrow">About &amp; Experience</span>
          <h2 className="section-title">
            From full-stack development to leading delivery teams
          </h2>
        </div>

        <div className="about-experience-grid">
          {/* Left Column: Concise Bio + Education */}
          <div className="about-bio-col" data-aos="fade-right">
            <p className="about-lead-text" data-aos="fade-up" data-aos-delay="60">
              {personalInfo.aboutSummary}
            </p>

            <div className="about-focus-block">
              <h3 className="about-sub-heading" data-aos="fade-right" data-aos-delay="90">
                Core Responsibilities
              </h3>
              <ul className="about-focus-list">
                <li data-aos="fade-up-right" data-aos-delay="120">
                  <CheckCircle2 size={15} className="inline-accent-icon" />
                  <span>Client requirement gathering, scoping, and technical architecture</span>
                </li>
                <li data-aos="fade-up-right" data-aos-delay="170">
                  <CheckCircle2 size={15} className="inline-accent-icon" />
                  <span>Code reviews, sprint coordination, and mentoring a 5+ developer team</span>
                </li>
                <li data-aos="fade-up-right" data-aos-delay="220">
                  <CheckCircle2 size={15} className="inline-accent-icon" />
                  <span>Hands-on development across React, Node.js, PHP, Android, and Python</span>
                </li>
              </ul>
            </div>

            <div className="about-education-block">
              <h3 className="about-sub-heading">
                <GraduationCap size={16} className="inline-accent-icon" />
                <span>Education &amp; Certification</span>
              </h3>
              <div className="edu-list">
                {education.map((edu, idx) => (
                  <div key={idx} className="edu-item spotlight-card" data-aos="zoom-in" data-aos-delay={idx * 80}>
                    <div className="edu-item-top">
                      <strong>{edu.degree}</strong>
                      <span className="edu-period">{edu.period}</span>
                    </div>
                    <div className="edu-institution">{edu.institution}</div>
                  </div>
                ))}
                {certifications.map((cert, idx) => (
                  <div key={`cert-${idx}`} className="edu-item spotlight-card" data-aos="zoom-in" data-aos-delay={160}>
                    <div className="edu-item-top">
                      <strong className="edu-cert-title">
                        <Award size={14} className="inline-accent-icon" />
                        <span>{cert.name}</span>
                      </strong>
                      <span className="edu-period">Certification</span>
                    </div>
                    <div className="edu-institution">{cert.issuer}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Experience Timeline */}
          <div className="experience-timeline-col">
            <div className="timeline-stack">
              {experience.map((exp, idx) => {
                const isOpen = expandedRole === idx;
                return (
                  <article
                    key={idx}
                    className={`timeline-card spotlight-card ${isOpen ? "is-expanded" : ""}`}
                    data-aos="fade-left"
                    data-aos-delay={idx * 90}
                  >
                    <button
                      type="button"
                      className="timeline-card-trigger"
                      onClick={() => setExpandedRole(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <div className="timeline-card-header">
                        <div className="timeline-role-wrap">
                          <span className="timeline-role-icon" aria-hidden="true">
                            <Briefcase size={15} />
                          </span>
                          <div>
                            <h3 className="timeline-role">{exp.role}</h3>
                            <div className="timeline-company">
                              {exp.company} · <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="timeline-right-meta">
                          <span className={`timeline-period ${exp.current ? "is-current" : ""}`}>
                            {exp.period}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`timeline-chevron ${isOpen ? "rotated" : ""}`}
                          />
                        </div>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="timeline-card-body">
                        <ul className="timeline-highlights">
                          {exp.highlights.map((item, hIdx) => (
                            <li key={hIdx} data-aos="fade-left" data-aos-delay={hIdx * 50}>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <div className="timeline-tech-list">
                          {exp.technologies.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="tech-tag-sm"
                              data-aos="zoom-in"
                              data-aos-delay={tIdx * 35}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
