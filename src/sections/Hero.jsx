import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, ArrowDown, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/Icons";
import MagneticButton from "../components/MagneticButton";
import { personalInfo } from "../data/personalInfo";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.hero.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero-section" aria-label="Introduction">
      {/* Subtle floating ambient glyphs (cosmic depth cue inspired by modern dark portfolios) */}
      <motion.div
        className="hero-float-glyph glyph-left"
        aria-hidden="true"
        animate={{ y: [-6, 8, -6], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <LinkedinIcon size={44} />
      </motion.div>
      <motion.div
        className="hero-float-glyph glyph-right"
        aria-hidden="true"
        animate={{ y: [7, -7, 7], opacity: [0.15, 0.27, 0.15] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <GithubIcon size={48} />
      </motion.div>
      <motion.div
        className="hero-float-glyph glyph-top-right"
        aria-hidden="true"
        animate={{ y: [-4, 6, -4], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Code2 size={32} />
      </motion.div>

      {/* Right-edge vertical availability pill (desktop) */}
      <a
        href="#contact"
        onClick={(e) => scrollTo(e, "#contact")}
        className="vertical-status-pill"
        aria-label={personalInfo.availability}
      >
        <span className="status-beacon" aria-hidden="true" />
        <span>OPEN FOR OPPORTUNITIES</span>
      </a>

      {/* Corner editorial micro-captions */}
      <div className="hero-corner-note note-top-left" aria-hidden="true">
        <span>GEETA POUDEL · POKHARA, NEPAL</span>
        <span>BUILDING CLEAN, SCALABLE MERN APPS</span>
      </div>
      <div className="hero-corner-note note-bottom-right" aria-hidden="true">
        <span>BSC CSIT · TRIBHUVAN UNIVERSITY</span>
        <span>REACT · NODE · EXPRESS · MONGODB</span>
      </div>

      {/* Main Centered Hero Stack */}
      <div className="hero-content">
        <motion.div
          className="hero-intro-pill"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="status-beacon" aria-hidden="true" />
          <span>{personalInfo.hero.greeting}</span>
        </motion.div>

        <motion.h1
          className="hero-headline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {personalInfo.hero.headlineLead}{" "}
          <span className="text-gradient-accent">{personalInfo.hero.headlineAccent}</span>
        </motion.h1>

        {/* Animated Role Rotator */}
        <motion.div
          className="hero-role-rotator"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          aria-live="polite"
        >
          <span className="role-prefix">&lt;</span>
          <div className="role-text-window">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                className="role-text-active"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                {personalInfo.hero.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="role-prefix">/&gt;</span>
        </motion.div>

        <motion.p
          className="hero-summary"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {personalInfo.hero.summary}
        </motion.p>

        {/* Magnetic Action Buttons */}
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <MagneticButton
            as="a"
            href="#projects"
            onClick={(e) => scrollTo(e, "#projects")}
            className="btn-primary-glow"
          >
            <span>View Projects</span>
            <ArrowRight size={16} />
          </MagneticButton>

          <MagneticButton
            as="a"
            href="#contact"
            onClick={(e) => scrollTo(e, "#contact")}
            className="btn-glass-secondary"
          >
            <Mail size={15} />
            <span>Contact Me</span>
          </MagneticButton>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="hero-socials"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-pill"
          >
            <GithubIcon size={16} />
            <span>GitHub</span>
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-pill"
          >
            <LinkedinIcon size={15} />
            <span>LinkedIn</span>
          </a>
        </motion.div>
      </div>

      {/* Signature Glowing Cosmic Horizon Arc (purple / indigo / blue) */}
      <div className="hero-horizon-wrap" aria-hidden="true">
        <div className="hero-horizon-glow" />
        <div className="hero-horizon-arc" />
        <div className="hero-horizon-arc-secondary" />
      </div>

      {/* Scroll Cue */}
      <motion.a
        href="#about"
        onClick={(e) => scrollTo(e, "#about")}
        className="hero-scroll-cue"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>
    </section>
  );
}
