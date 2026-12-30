import { motion } from "framer-motion";
import { Layers, Layout, Server, Database, Network, Smartphone, ArrowRight } from "lucide-react";
import BentoCard from "../components/BentoCard";
import { expertiseData } from "../data/expertise";

const ICON_MAP = {
  Layers,
  Layout,
  Server,
  Database,
  Network,
  Smartphone
};

const SPOTLIGHT_MAP = {
  violet: "rgba(139, 92, 246, 0.2)",
  blue: "rgba(56, 189, 248, 0.18)",
  indigo: "rgba(99, 102, 241, 0.2)"
};

export default function Expertise() {
  return (
    <section id="expertise" className="portfolio-section" aria-label="Core Expertise">
      <div className="section-inner">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-num">02</span>
            <span className="eyebrow-sep">/</span>
            <span>CORE EXPERTISE</span>
          </span>
          <h2 className="section-title">What I build &amp; specialize in.</h2>
          <p className="section-subtitle">
            Combining clean frontend craft with structured backend engineering across the MERN stack.
          </p>
        </motion.div>

        <div className="expertise-bento-grid">
          {expertiseData.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Layers;
            return (
              <BentoCard
                key={item.id}
                className={`expertise-card ${item.featured ? "expertise-card-featured" : ""}`}
                spotlightColor={SPOTLIGHT_MAP[item.accent] || SPOTLIGHT_MAP.violet}
                delay={idx * 0.06}
              >
                <div className="expertise-card-top">
                  <div className={`expertise-icon-box accent-${item.accent}`}>
                    <Icon size={20} />
                  </div>
                  <span className="expertise-card-num">0{idx + 1}</span>
                </div>

                <h3 className="expertise-card-title">{item.title}</h3>
                <p className="expertise-card-desc">{item.description}</p>

                {/* Featured card interactive architecture flow strip */}
                {item.featured && (
                  <div className="mern-flow-strip" aria-label="MERN architecture flow">
                    <span className="flow-node">React UI</span>
                    <ArrowRight size={13} className="flow-arrow" />
                    <span className="flow-node">REST API</span>
                    <ArrowRight size={13} className="flow-arrow" />
                    <span className="flow-node">Express / Node</span>
                    <ArrowRight size={13} className="flow-arrow" />
                    <span className="flow-node">MongoDB</span>
                  </div>
                )}

                <div className="expertise-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="glass-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
