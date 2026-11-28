import React from "react";
import { Briefcase, Cloud, Layers, Users } from "lucide-react";
import { snapshotItems } from "../data/portfolioData";

const snapshotIcons = [Briefcase, Users, Layers, Cloud];

export default function SnapshotBar() {
  return (
    <section id="snapshot" aria-label="Professional Snapshot" className="snapshot-section">
      <div className="snapshot-container">
        <div className="snapshot-grid">
          {snapshotItems.map((item, idx) => {
            const Icon = snapshotIcons[idx % snapshotIcons.length];
            return (
              <div key={idx} className={`snapshot-item spotlight-card reveal-on-scroll reveal-delay-${idx + 1}`}>
                <div className="snapshot-top-row">
                  <div className="snapshot-value">{item.value}</div>
                  <span className="snapshot-icon-badge" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                </div>
                <div className="snapshot-label">{item.label}</div>
                <div className="snapshot-detail">{item.detail}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
