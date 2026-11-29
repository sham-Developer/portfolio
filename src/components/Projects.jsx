import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Cpu, Eye, Layers, Smartphone } from "lucide-react";
import { projects } from "../data/portfolioData";

const filterTabs = [
  { id: "all", label: "All Projects", icon: Layers },
  { id: "fullstack", label: "Full Stack", icon: Cpu },
  { id: "cv", label: "Computer Vision", icon: Eye },
  { id: "mobile", label: "Android", icon: Smartphone }
];

const matchesFilter = (project, filter) => {
  if (filter === "all") return true;
  if (filter === "fullstack") return project.category.toLowerCase().includes("full stack");
  if (filter === "cv") return project.category.toLowerCase().includes("vision");
  if (filter === "mobile") return project.category.toLowerCase().includes("android");
  return true;
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredProjects = projects.filter((p) => matchesFilter(p, activeFilter));
  const totalSlides = filteredProjects.length;
  const safeIndex = totalSlides > 0 ? currentIndex % totalSlides : 0;

  const handleFilterChange = (tabId) => {
    setActiveFilter(tabId);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    if (totalSlides <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    if (totalSlides <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="projects-header-row">
          <div className="section-header" data-aos="fade-right">
            <span className="section-eyebrow">Selected Projects</span>
            <h2 className="section-title">
              Production systems built for real workflows
            </h2>
            <p className="section-subtitle">
              Browse projects spanning enterprise full-stack web &amp; mobile, real-time computer vision, and native Android.
            </p>
          </div>

          <div className="filter-tabs-row" role="tablist" aria-label="Filter projects by domain" data-aos="fade-left">
            {filterTabs.map((tab, tIdx) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => handleFilterChange(tab.id)}
                  data-aos="zoom-in"
                  data-aos-delay={tIdx * 55}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Project Carousel */}
        <div
          className="projects-carousel"
          data-aos="zoom-in-up"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label="Selected Projects Carousel"
        >
          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${safeIndex * 100}%)` }}
            >
              {filteredProjects.map((proj) => (
                <div key={proj.id} className="carousel-slide">
                  <article className="project-lead-card spotlight-card carousel-project-card">
                    <div className="project-lead-content">
                      <div className="project-meta-row" data-aos="fade-down" data-aos-delay="50">
                        <span className="project-category">{proj.category}</span>
                        {proj.badge && <span className="project-badge">{proj.badge}</span>}
                      </div>

                      <h3 className="project-card-title" data-aos="fade-right" data-aos-delay="90">
                        {proj.title}
                      </h3>
                      <p className="project-card-summary" data-aos="fade-up" data-aos-delay="130">
                        {proj.summary}
                      </p>

                      <ul className="project-feature-list">
                        {proj.keyPoints.slice(0, 2).map((pt, i) => (
                          <li key={i} data-aos="fade-right" data-aos-delay={160 + i * 50}>
                            <Check size={15} className="feature-check-icon" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="project-tech-row">
                        {proj.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="tech-tag"
                            data-aos="zoom-in"
                            data-aos-delay={220 + i * 40}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-lead-media" data-aos="zoom-in-left" data-aos-delay="120">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="project-card-img"
                        loading="lazy"
                      />
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls Bar */}
          <div className="carousel-controls-bar">
            <div className="carousel-counter">
              <span className="counter-current">
                {String(safeIndex + 1).padStart(2, "0")}
              </span>
              <span className="counter-sep">/</span>
              <span className="counter-total">
                {String(totalSlides).padStart(2, "0")}
              </span>
            </div>

            <div className="carousel-dots" role="tablist" aria-label="Choose a project slide">
              {filteredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  className={`carousel-dot ${idx === safeIndex ? "is-active" : ""}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Show ${proj.title}`}
                  aria-current={idx === safeIndex ? "true" : "false"}
                />
              ))}
            </div>

            <div className="carousel-nav-btns">
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={handlePrev}
                disabled={totalSlides <= 1}
                aria-label="Previous project"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="carousel-arrow-btn"
                onClick={handleNext}
                disabled={totalSlides <= 1}
                aria-label="Next project"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
