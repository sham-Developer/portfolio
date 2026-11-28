import React, { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const startExit = () => {
      setExiting(true);
      setTimeout(() => setVisible(false), 420);
    };

    const minTimer = setTimeout(() => {
      if (document.readyState === "complete") {
        startExit();
      } else {
        window.addEventListener("load", startExit, { once: true });
      }
    }, 700);

    // Safety fallback in case load event already fired or stalls
    const maxTimer = setTimeout(startExit, 1800);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener("load", startExit);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`site-preloader ${exiting ? "is-exiting" : ""}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="preloader-inner">
        <div className="preloader-cube" aria-hidden="true">
          <span className="p-face p-front">&lt;/&gt;</span>
          <span className="p-face p-back">{"{ }"}</span>
          <span className="p-face p-right">SR</span>
          <span className="p-face p-left">( )</span>
          <span className="p-face p-top">#</span>
          <span className="p-face p-bottom">*</span>
        </div>

        <div className="preloader-title">Sham R</div>
        <div className="preloader-subtitle">Software Developer &amp; Team Leader</div>

        <div className="preloader-track" aria-hidden="true">
          <div className="preloader-bar" />
        </div>
      </div>
    </div>
  );
}

