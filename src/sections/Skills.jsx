import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TechLogo } from "../components/Icons";
import BentoCard from "../components/BentoCard";
import { techStackData } from "../data/skills";

const FILTER_TABS = ["All", "Frontend", "Backend", "Database", "Tools"];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("All");

  const visibleCategories =
    activeTab === "All"
      ? techStackData
      : techStackData.filter((cat) => cat.category === activeTab);

  return (
    <section id="skills" className="portfolio-section" aria-label="Tech Stack">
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
              <span className="eyebrow-num">03</span>
              <span className="eyebrow-sep">/</span>
              <span>TECH STACK</span>
            </span>
            <h2 className="section-title">Tools &amp; technologies.</h2>
          </div>

          <div className="stack-filter-bar" role="tablist" aria-label="Filter tech stack">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`stack-filter-btn ${isSelected ? "is-selected" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      className="stack-filter-active-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span>{tab}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="stack-categories-grid">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={visibleCategories.length === 1 ? "stack-single-span" : ""}
              >
                <BentoCard className="stack-category-card">
                  <div className="stack-category-head">
                    <div>
                      <h3 className="stack-category-title">{category.category}</h3>
                      <p className="stack-category-sub">{category.subtitle}</p>
                    </div>
                    <span className="stack-count-badge">{category.items.length}</span>
                  </div>

                  <div className="stack-items-grid">
                    {category.items.map((tech) => (
                      <motion.div
                        key={tech.name}
                        className="tech-tile"
                        whileHover={{ y: -3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 24 }}
                      >
                        <div className="tech-tile-icon">
                          <TechLogo name={tech.key} size={22} />
                        </div>
                        <div className="tech-tile-meta">
                          <span className="tech-tile-name">{tech.name}</span>
                          <span className="tech-tile-note">{tech.note}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </BentoCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
