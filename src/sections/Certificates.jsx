import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import BentoCard from "../components/BentoCard";
import { certificatesData } from "../data/certificates";

export default function Certificates() {
  return (
    <section id="certificates" className="portfolio-section" aria-label="Certifications">
      <div className="section-inner">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-num">06</span>
            <span className="eyebrow-sep">/</span>
            <span>CERTIFICATIONS</span>
          </span>
          <h2 className="section-title">Verified coursework.</h2>
          <p className="section-subtitle">
            Certifications earned while strengthening full-stack, backend, and responsive web foundations.
          </p>
        </motion.div>

        <div className="certs-grid">
          {certificatesData.map((cert, idx) => (
            <BentoCard
              key={cert.id}
              className="cert-bento-card"
              delay={idx * 0.08}
              spotlightColor={idx === 2 ? "rgba(56, 189, 248, 0.18)" : "rgba(139, 92, 246, 0.18)"}
            >
              <div className="cert-top-row">
                <div className="cert-icon-box">
                  <Award size={19} />
                </div>
                <span className="cert-type-badge">{cert.credentialType}</span>
              </div>

              <div className="cert-body">
                <span className="cert-num">CREDENTIAL {cert.number}</span>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>

              <div className="expertise-tags">
                {cert.skills.map((skill) => (
                  <span key={skill} className="glass-tag">
                    {skill}
                  </span>
                ))}
              </div>

              {cert.certificateUrl && (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-btn"
                  aria-label={`Verify ${cert.title} credential`}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
