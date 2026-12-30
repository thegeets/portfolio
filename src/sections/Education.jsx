import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Code2, Calendar, MapPin } from "lucide-react";
import BentoCard from "../components/BentoCard";
import { journeyData } from "../data/education";

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"]
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="portfolio-section" aria-label="Education and Journey">
      <div className="section-inner">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-num">05</span>
            <span className="eyebrow-sep">/</span>
            <span>EDUCATION &amp; JOURNEY</span>
          </span>
          <h2 className="section-title">Learning by building.</h2>
          <p className="section-subtitle">
            My academic path in computer science and authentic development milestones.
          </p>
        </motion.div>

        <div className="timeline-shell" ref={timelineRef}>
          {/* Animated Scroll-Linked Spine */}
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-track-fill" style={{ scaleY: lineScaleY }} />
          </div>

          <div className="timeline-items">
            {journeyData.map((item, idx) => {
              const Icon = item.tag === "DEVELOPMENT" ? Code2 : GraduationCap;
              return (
                <div key={item.id} className="timeline-row">
                  <div className={`timeline-node ${item.isCurrent ? "is-current" : ""}`} aria-hidden="true">
                    <Icon size={15} />
                  </div>

                  <BentoCard
                    className={`timeline-card ${item.isCurrent ? "timeline-card-current" : ""}`}
                    delay={idx * 0.07}
                    spotlightColor={
                      item.isCurrent ? "rgba(139, 92, 246, 0.22)" : "rgba(56, 189, 248, 0.14)"
                    }
                  >
                    <div className="timeline-card-top">
                      <span className={`timeline-badge ${item.isCurrent ? "badge-live" : ""}`}>
                        {item.isCurrent && <span className="status-beacon sm" aria-hidden="true" />}
                        {item.tag}
                      </span>
                      <span className="timeline-period">
                        <Calendar size={12} />
                        <span>{item.period}</span>
                      </span>
                    </div>

                    <h3 className="timeline-title">{item.title}</h3>

                    <div className="timeline-org-row">
                      <span className="timeline-org">{item.organization}</span>
                      <span className="timeline-dot-sep">·</span>
                      <span className="timeline-loc">
                        <MapPin size={12} />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    <p className="timeline-desc">{item.description}</p>

                    <div className="expertise-tags">
                      {item.highlights.map((tag) => (
                        <span key={tag} className="glass-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </BentoCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
