import { motion } from "framer-motion";
import { MapPin, GraduationCap, Code2, Sparkles, Download } from "lucide-react";
import BentoCard from "../components/BentoCard";
import { personalInfo } from "../data/personalInfo";
import profilePhoto from "../assets/geeta-profile.jpg";

const HIGHLIGHT_ICONS = [MapPin, GraduationCap, Sparkles, Code2];

export default function About() {
  return (
    <section id="about" className="portfolio-section" aria-label="About Me">
      <div className="section-inner">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-num">{personalInfo.about.index}</span>
            <span className="eyebrow-sep">/</span>
            <span>{personalInfo.about.label}</span>
          </span>
          <h2 className="section-title">{personalInfo.about.title}</h2>
        </motion.div>

        <div className="about-bento-grid">
          {/* Portrait Card */}
          <BentoCard className="about-photo-card" spotlightColor="rgba(99, 102, 241, 0.22)">
            <div className="about-photo-frame">
              <img
                src={profilePhoto}
                alt="Portrait of Geeta Poudel"
                className="about-photo-img"
                loading="lazy"
              />
              <div className="about-photo-overlay" aria-hidden="true" />
              <div className="about-photo-caption">
                <div className="caption-top">
                  <span className="status-beacon" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </div>
                <p className="caption-name">{personalInfo.name}</p>
                <p className="caption-role">BSc CSIT · SOCH College of IT</p>
              </div>
            </div>
          </BentoCard>

          {/* Bio & Facts Column */}
          <div className="about-right-stack">
            <BentoCard className="about-bio-card" delay={0.08}>
              <div className="bio-paragraphs">
                {personalInfo.about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="bio-text">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="about-cv-row">
                <a
                  href={`${import.meta.env.BASE_URL}Geeta-Poudel-CV.pdf`}
                  download="Geeta-Poudel-CV.pdf"
                  className="btn-glass-secondary btn-sm"
                >
                  <Download size={15} />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </BentoCard>

            <div className="about-highlights-grid">
              {personalInfo.about.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <BentoCard
                    key={item.label}
                    className="about-mini-card"
                    delay={0.12 + idx * 0.05}
                    spotlightColor={
                      idx % 2 === 0 ? "rgba(139, 92, 246, 0.16)" : "rgba(56, 189, 248, 0.14)"
                    }
                  >
                    <div className="about-mini-icon">
                      <Icon size={17} />
                    </div>
                    <span className="about-mini-label">{item.label}</span>
                    <span className="about-mini-value">{item.value}</span>
                  </BentoCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
