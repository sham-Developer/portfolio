import React from "react";
import { Briefcase, Cloud, Layers, Users } from "lucide-react";
import { snapshotItems } from "../data/portfolioData";

const snapshotIcons = [Briefcase, Users, Layers, Cloud];
const snapshotAos = ["fade-up-right", "fade-up", "fade-down", "fade-up-left"];

export default function SnapshotBar() {
  return (
    <section id="snapshot" aria-label="Professional Snapshot" className="snapshot-section">
      <div className="snapshot-container">
        <div className="snapshot-grid">
          {snapshotItems.map((item, idx) => {
            const Icon = snapshotIcons[idx % snapshotIcons.length];
            const aosType = snapshotAos[idx % snapshotAos.length];
            return (
              <div
                key={idx}
                className="snapshot-item spotlight-card"
                data-aos={aosType}
                data-aos-delay={idx * 80}
              >
                <div className="snapshot-top-row">
                  <div className="snapshot-value" data-aos="fade-right" data-aos-delay={idx * 80 + 60}>
                    {item.value}
                  </div>
                  <span
                    className="snapshot-icon-badge"
                    aria-hidden="true"
                    data-aos="zoom-in"
                    data-aos-delay={idx * 80 + 100}
                  >
                    <Icon size={20} strokeWidth={2} />
                  </span>
                </div>
                <div className="snapshot-label" data-aos="fade-up" data-aos-delay={idx * 80 + 120}>
                  {item.label}
                </div>
                <div className="snapshot-detail" data-aos="fade-up" data-aos-delay={idx * 80 + 160}>
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
