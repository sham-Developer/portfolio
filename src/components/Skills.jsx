import React from "react";
import { Database, Layout, Server, Smartphone, Wrench } from "lucide-react";
import { skillCategories } from "../data/portfolioData";
import TechIcon from "./TechIcon";

const categoryIcons = {
  Frontend: Layout,
  Backend: Server,
  "Mobile Development": Smartphone,
  Database: Database,
  "Tools & Deployment": Wrench
};

const skillAos = [
  "fade-up-right",
  "fade-up",
  "fade-up-left",
  "fade-right",
  "fade-left"
];

const pillAos = ["zoom-in", "fade-up-right", "fade-up", "fade-up-left", "zoom-in-up"];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-down">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">
            Core technologies used in production
          </h2>
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.title] || Wrench;
            const aosType = skillAos[idx % skillAos.length];
            return (
              <div
                key={idx}
                className="skill-category-block spotlight-card"
                data-aos={aosType}
                data-aos-delay={idx * 70}
              >
                <h3 className="skill-category-title" data-aos="fade-right" data-aos-delay={idx * 70 + 50}>
                  <span className="skill-cat-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span>{category.title}</span>
                </h3>
                <div className="skill-pills-wrap">
                  {category.skills.map((skill, sIdx) => {
                    const pillAnimation = pillAos[(idx + sIdx) % pillAos.length];
                    return (
                      <span
                        key={sIdx}
                        className="skill-pill"
                        data-aos={pillAnimation}
                        data-aos-delay={idx * 50 + sIdx * 40}
                      >
                        <TechIcon name={skill} size={13} />
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
