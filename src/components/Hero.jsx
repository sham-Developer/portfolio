import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Eye,
  FileText,
  Layers,
  Mail,
  Smartphone
} from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { personalInfo } from "../data/portfolioData";

const ROLES = [
  "Software Developer",
  "Full Stack Developer",
  "Android Developer",
  "Software Team Leader"
];

const CUBE_FACES = [
  { label: "React", icon: Code2, cls: "cube-front" },
  { label: "Node.js", icon: Cpu, cls: "cube-back" },
  { label: "Android", icon: Smartphone, cls: "cube-right" },
  { label: "OpenCV", icon: Eye, cls: "cube-left" },
  { label: "MySQL", icon: Database, cls: "cube-top" },
  { label: "Full Stack", icon: Layers, cls: "cube-bottom" }
];

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const sceneRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Typing / cycling role animation
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return;
    }

    const currentRole = ROLES[roleIndex];
    let timeout;

    if (!isDeleting && typedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 250);
    } else {
      const speed = isDeleting ? 45 : 80;
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.slice(0, typedText.length - 1)
          : currentRole.slice(0, typedText.length + 1);
        setTypedText(nextText);
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  const handleSceneMouseMove = (e) => {
    if (!sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -22, y: relX * 22 });
  };

  const handleSceneMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-status-badge">
            <span className="status-pulse-dot" aria-hidden="true" />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero-name">
            Hi, I&apos;m <span className="hero-name-accent">{personalInfo.name}</span>
          </h1>

          <div className="hero-typed-role" aria-live="polite">
            <span className="typed-role-text">{typedText}</span>
            <span className="typed-cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero-intro">
            {personalInfo.intro}
          </p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <ArrowDown size={16} />
            </a>

            <button
              type="button"
              className="btn-secondary"
              onClick={onOpenResume}
            >
              <FileText size={16} />
              <span>Download Resume</span>
            </button>

            <a href="#contact" className="btn-text-link">
              <Mail size={15} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-meta-links">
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

            <span className="hero-location-tag">{personalInfo.location}</span>
          </div>
        </div>

        {/* Interactive 3D Tech Cube & Orbital Visual */}
        <div
          className="hero-visual"
          ref={sceneRef}
          onMouseMove={handleSceneMouseMove}
          onMouseLeave={handleSceneMouseLeave}
        >
          <div
            className="hero-3d-stage"
            style={{
              transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
            }}
          >
            <div className="orbit-ring orbit-ring-1" aria-hidden="true">
              <span className="orbit-dot" />
            </div>
            <div className="orbit-ring orbit-ring-2" aria-hidden="true">
              <span className="orbit-dot" />
            </div>

            <div className="floating-cube" aria-hidden="true">
              {CUBE_FACES.map((face) => {
                const Icon = face.icon;
                return (
                  <div key={face.cls} className={`cube-face ${face.cls}`}>
                    <Icon size={24} />
                    <span>{face.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-visual-caption">
            <span>Interactive Stack</span>
            <strong>Web · Android · Computer Vision</strong>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a href="#snapshot" className="hero-scroll-indicator" aria-label="Scroll to Professional Snapshot">
        <span className="scroll-mouse" aria-hidden="true">
          <span className="scroll-wheel" />
        </span>
        <span className="scroll-label">Scroll</span>
      </a>
    </section>
  );
}
