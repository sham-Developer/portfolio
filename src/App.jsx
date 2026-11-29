import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SnapshotBar from "./components/SnapshotBar";
import AboutExperience from "./components/AboutExperience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorEffects from "./components/CursorEffects";
import Preloader from "./components/Preloader";
import "./App.css";
import "./styles/modals.css";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 20,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const mutationObserver = new MutationObserver(() => {
      AOS.refresh();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="portfolio-app">
      <Preloader />
      <CursorEffects />

      <div
        className="scroll-progress-indicator"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <Hero />
        <SnapshotBar />
        <AboutExperience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      <button
        type="button"
        className={`floating-back-to-top ${showBackToTop ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        title="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
