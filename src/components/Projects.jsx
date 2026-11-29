import React, { useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cpu,
  Eye,
  Layers,
  Smartphone,
  User
} from "lucide-react";
import { personalInfo, personalProjects, projects } from "../data/portfolioData";

const filterTabs = [
  { id: "all", label: "All", icon: Layers },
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
  const [projectScope, setProjectScope] = useState("company");
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAllPersonal, setShowAllPersonal] = useState(false);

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

  const visiblePersonal = showAllPersonal ? personalProjects : personalProjects.slice(0, 2);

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
              Browse company &amp; client systems or switch to personal projects.
            </p>
          </div>

          <div className="projects-controls-stack" data-aos="fade-left">
            {/* Scope Switcher: Company vs Personal */}
            <div className="scope-switcher" role="tablist" aria-label="Project source">
              <button
                type="button"
                role="tab"
                aria-selected={projectScope === "company"}
                className={`filter-tab-btn ${projectScope === "company" ? "is-active" : ""}`}
                onClick={() => setProjectScope("company")}
              >
                <Briefcase size={14} />
                <span>Company Projects</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={projectScope === "personal"}
                className={`filter-tab-btn ${projectScope === "personal" ? "is-active" : ""}`}
                onClick={() => setProjectScope("personal")}
              >
                <User size={14} />
                <span>Personal Projects</span>
              </button>
            </div>

            {/* Domain Filter Tabs (for Company Carousel) */}
            {projectScope === "company" && (
              <div className="filter-tabs-row" role="tablist" aria-label="Filter company projects by domain">
                {filterTabs.map((tab) => {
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
                    >
                      <Icon size={14} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* COMPANY PROJECTS: Interactive Carousel */}
        {projectScope === "company" && (
          <div
            className="projects-carousel"
            data-aos="zoom-in-up"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-roledescription="carousel"
            aria-label="Company Projects Carousel"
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
                        <div className="project-meta-row">
                          <span className="project-category">{proj.category}</span>
                          {proj.badge && <span className="project-badge">{proj.badge}</span>}
                        </div>

                        <h3 className="project-card-title">{proj.title}</h3>
                        <p className="project-card-summary">{proj.summary}</p>

                        <ul className="project-feature-list">
                          {proj.keyPoints.slice(0, 2).map((pt, i) => (
                            <li key={i}>
                              <Check size={15} className="feature-check-icon" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="project-tech-row">
                          {proj.technologies.map((tech, i) => (
                            <span key={i} className="tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="project-lead-media">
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
        )}

        {/* PERSONAL PROJECTS: 2-Card Grid + View All Projects */}
        {projectScope === "personal" && (
          <div className="personal-projects-wrap" data-aos="zoom-in-up">
            {visiblePersonal.length > 0 ? (
              <>
                <div className="projects-two-grid">
                  {visiblePersonal.map((proj) => (
                    <article key={proj.id} className="project-grid-card spotlight-card personal-project-card">
                      {proj.image && (
                        <div className="project-grid-media">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="project-card-img"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="project-grid-body">
                        <div className="project-meta-row">
                          <span className="project-category">{proj.category}</span>
                        </div>
                        <h3 className="project-card-title">{proj.title}</h3>
                        <p className="project-card-summary">{proj.summary}</p>
                        <div className="project-tech-row">
                          {proj.technologies.map((tech, i) => (
                            <span key={i} className="tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {personalProjects.length > 2 && (
                  <div className="view-all-projects-row">
                    <button
                      type="button"
                      className="btn-more-projects"
                      onClick={() => setShowAllPersonal((prev) => !prev)}
                      aria-expanded={showAllPersonal}
                    >
                      <span>{showAllPersonal ? "Show Fewer Projects" : `View All Projects (${personalProjects.length})`}</span>
                      {showAllPersonal ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="personal-projects-empty spotlight-card">
                <div className="personal-empty-content">
                  <span className="project-category">Personal &amp; Open Source</span>
                  <h3 className="project-card-title">Personal Projects on GitHub</h3>
                  <p className="project-card-summary">
                    Personal experiments, side projects, and code samples are hosted on my GitHub profile.
                  </p>
                  <a
                    href={`${personalInfo.github}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>View All Projects on GitHub</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
