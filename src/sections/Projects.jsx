import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Check, Maximize2, X, Globe } from "lucide-react";
import { GithubIcon } from "../components/Icons";
import MagneticButton from "../components/MagneticButton";
import BentoCard from "../components/BentoCard";
import { projectsData } from "../data/projects";

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);

  const featuredProjects = projectsData.filter((p) => p.tier === "featured");
  const secondaryProjects = projectsData.filter((p) => p.tier !== "featured");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setPreviewProject(null);
    };
    if (previewProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [previewProject]);

  return (
    <section id="projects" className="portfolio-section" aria-label="Featured Projects">
      <div className="section-inner">
        <motion.div
          className="section-heading-row"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-heading-block compact">
            <span className="section-eyebrow">
              <span className="eyebrow-num">04</span>
              <span className="eyebrow-sep">/</span>
              <span>FEATURED PROJECTS</span>
            </span>
            <h2 className="section-title">Selected live work.</h2>
            <p className="section-subtitle">
              Real full-stack MERN platforms and web applications built, deployed, and maintained live.
            </p>
          </div>
          <span className="project-total-pill">{projectsData.length} Live Projects</span>
        </motion.div>

        {/* Flagship Full-Width Alternating Showcase (Projects 01–03) */}
        <div className="projects-showcase-list">
          {featuredProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <BentoCard
                key={project.id}
                className={`project-showcase-card ${reversed ? "is-reversed" : ""}`}
                spotlightColor={
                  idx === 0
                    ? "rgba(167, 139, 250, 0.16)"
                    : idx === 1
                      ? "rgba(56, 189, 248, 0.16)"
                      : "rgba(99, 102, 241, 0.18)"
                }
                delay={idx * 0.06}
              >
                {/* Live Browser Mockup Frame */}
                <div className="project-preview-col">
                  <button
                    type="button"
                    className="browser-mockup"
                    onClick={() => setPreviewProject(project)}
                    aria-label={`Inspect full preview of ${project.title}`}
                  >
                    <div className="browser-chrome">
                      <div className="window-dots" aria-hidden="true">
                        <span className="wdot wdot-red" />
                        <span className="wdot wdot-yellow" />
                        <span className="wdot wdot-green" />
                      </div>
                      <div className="browser-url-bar">
                        <Globe size={11} />
                        <span>{project.domain}</span>
                      </div>
                      <span className="browser-expand-hint" aria-hidden="true">
                        <Maximize2 size={12} />
                      </span>
                    </div>

                    <div className="browser-viewport">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="browser-screenshot"
                        loading="lazy"
                      />
                      <div className="browser-hover-veil">
                        <span className="preview-chip">
                          <Maximize2 size={13} />
                          <span>Expand preview</span>
                        </span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Project Narrative & Stack */}
                <div className="project-details-col">
                  <div className="project-meta-row">
                    <span className="project-index-badge">PROJECT {project.number}</span>
                    <span className="project-category-label">{project.category}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-description">{project.description}</p>

                  {project.highlights && (
                    <ul className="project-highlights-list">
                      {project.highlights.map((point) => (
                        <li key={point} className="project-highlight-item">
                          <Check size={14} className="highlight-check" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="project-tech-row">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="glass-tag tag-accent">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-cta-row">
                    <MagneticButton
                      as="a"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-glow btn-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </MagneticButton>

                    <MagneticButton
                      as="a"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass-secondary btn-sm"
                    >
                      <GithubIcon size={15} />
                      <span>Source Code</span>
                    </MagneticButton>
                  </div>
                </div>
              </BentoCard>
            );
          })}
        </div>

        {/* Additional Live Projects Bento Grid (Projects 04–05) */}
        {secondaryProjects.length > 0 && (
          <div className="projects-secondary-grid">
            {secondaryProjects.map((project, idx) => (
              <BentoCard
                key={project.id}
                className="project-grid-card"
                spotlightColor={idx === 0 ? "rgba(139, 92, 246, 0.16)" : "rgba(56, 189, 248, 0.16)"}
                delay={idx * 0.08}
              >
                <button
                  type="button"
                  className="browser-mockup"
                  onClick={() => setPreviewProject(project)}
                  aria-label={`Inspect full preview of ${project.title}`}
                >
                  <div className="browser-chrome">
                    <div className="window-dots" aria-hidden="true">
                      <span className="wdot wdot-red" />
                      <span className="wdot wdot-yellow" />
                      <span className="wdot wdot-green" />
                    </div>
                    <div className="browser-url-bar">
                      <Globe size={11} />
                      <span>{project.domain}</span>
                    </div>
                    <span className="browser-expand-hint" aria-hidden="true">
                      <Maximize2 size={12} />
                    </span>
                  </div>
                  <div className="browser-viewport">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="browser-screenshot"
                      loading="lazy"
                    />
                    <div className="browser-hover-veil">
                      <span className="preview-chip">
                        <Maximize2 size={13} />
                        <span>Expand preview</span>
                      </span>
                    </div>
                  </div>
                </button>

                <div className="project-grid-body">
                  <div className="project-meta-row">
                    <span className="project-index-badge">PROJECT {project.number}</span>
                    <span className="project-category-label">{project.category}</span>
                  </div>

                  <h3 className="project-grid-title">{project.title}</h3>
                  <p className="project-description compact">{project.description}</p>

                  <div className="project-tech-row">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="glass-tag tag-accent">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-cta-row">
                    <MagneticButton
                      as="a"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-glow btn-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </MagneticButton>

                    <MagneticButton
                      as="a"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass-secondary btn-sm"
                    >
                      <GithubIcon size={15} />
                      <span>Source Code</span>
                    </MagneticButton>
                  </div>
                </div>
              </BentoCard>
            ))}
          </div>
        )}
      </div>

      {/* Full Screenshot Lightbox Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
          >
            <motion.div
              className="lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={`${previewProject.title} website preview`}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-header">
                <div className="lightbox-title-group">
                  <span className="lightbox-title">{previewProject.title}</span>
                  <span className="lightbox-url">{previewProject.domain}</span>
                </div>
                <div className="lightbox-actions">
                  <a
                    href={previewProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-glow btn-xs"
                  >
                    <span>Open Live</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={() => setPreviewProject(null)}
                    aria-label="Close preview"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
              <div className="lightbox-img-wrap">
                <img
                  src={previewProject.image}
                  alt={previewProject.imageAlt}
                  className="lightbox-img"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
