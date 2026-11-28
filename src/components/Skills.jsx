import React, { useState } from "react";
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

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header reveal-on-scroll">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">
            Core technologies used in production
          </h2>
          {selectedSkill && (
            <p className="skill-selection-hint">
              Highlighted: <strong>{selectedSkill}</strong>
            </p>
          )}
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.title] || Wrench;
            return (
              <div key={idx} className={`skill-category-block spotlight-card reveal-on-scroll reveal-delay-${(idx % 5) + 1}`}>
                <h3 className="skill-category-title">
                  <span className="skill-cat-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span>{category.title}</span>
                </h3>
                <div className="skill-pills-wrap">
                  {category.skills.map((skill, sIdx) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={sIdx}
                        type="button"
                        className={`skill-pill ${isSelected ? "is-selected" : ""}`}
                        onClick={() => setSelectedSkill(isSelected ? null : skill)}
                      >
                        <TechIcon name={skill} size={13} />
                        <span>{skill}</span>
                      </button>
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
