import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon, FacebookIcon, InstagramIcon } from "../components/Icons";
import MagneticButton from "../components/MagneticButton";
import BentoCard from "../components/BentoCard";
import { personalInfo } from "../data/personalInfo";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="portfolio-section" aria-label="Contact">
      <div className="section-inner">
        <motion.div
          className="section-heading-block centered"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">
            <span className="eyebrow-num">08</span>
            <span className="eyebrow-sep">/</span>
            <span>CONTACT</span>
          </span>
          <h2 className="section-title">
            Let&apos;s build something <span className="text-gradient-accent">together.</span>
          </h2>
          <p className="section-subtitle">
            Open to internships, junior full-stack opportunities, and interesting web collaborations.
          </p>
        </motion.div>

        <div className="contact-bento-grid">
          {/* Left: Direct Channels */}
          <div className="contact-left-stack">
            <BentoCard className="contact-email-card" spotlightColor="rgba(139, 92, 246, 0.22)">
              <div className="email-card-top">
                <span className="email-card-label">
                  <Mail size={14} />
                  <span>Direct Email</span>
                </span>
                <span className="timeline-badge badge-live">
                  <span className="status-beacon sm" aria-hidden="true" />
                  <span>AVAILABLE</span>
                </span>
              </div>

              <a href={personalInfo.emailLink} className="email-display-link">
                {personalInfo.email}
              </a>

              <div className="email-card-actions">
                <button type="button" className="btn-glass-secondary btn-sm" onClick={handleCopy}>
                  {copied ? <Check size={14} className="copy-ok" /> : <Copy size={14} />}
                  <span>{copied ? "Copied" : "Copy Email"}</span>
                </button>
                <a href={personalInfo.emailLink} className="btn-primary-glow btn-sm">
                  <span>Open Mail App</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </BentoCard>

            <BentoCard className="contact-socials-card" delay={0.08}>
              <span className="socials-card-heading">Find me online</span>
              <div className="social-cards-list">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-row-link"
                >
                  <span className="social-row-icon">
                    <GithubIcon size={17} />
                  </span>
                  <div className="social-row-meta">
                    <span className="social-row-name">GitHub</span>
                    <span className="social-row-handle">@thegeets</span>
                  </div>
                  <ArrowUpRight size={15} className="social-row-arrow" />
                </a>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-row-link"
                >
                  <span className="social-row-icon">
                    <LinkedinIcon size={16} />
                  </span>
                  <div className="social-row-meta">
                    <span className="social-row-name">LinkedIn</span>
                    <span className="social-row-handle">Geeta Poudel</span>
                  </div>
                  <ArrowUpRight size={15} className="social-row-arrow" />
                </a>

                <a
                  href={personalInfo.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-row-link"
                >
                  <span className="social-row-icon">
                    <FacebookIcon size={16} />
                  </span>
                  <div className="social-row-meta">
                    <span className="social-row-name">Facebook</span>
                    <span className="social-row-handle">geeta.poudel.5621</span>
                  </div>
                  <ArrowUpRight size={15} className="social-row-arrow" />
                </a>

                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-row-link"
                >
                  <span className="social-row-icon">
                    <InstagramIcon size={16} />
                  </span>
                  <div className="social-row-meta">
                    <span className="social-row-name">Instagram</span>
                    <span className="social-row-handle">@geets.poudel</span>
                  </div>
                  <ArrowUpRight size={15} className="social-row-arrow" />
                </a>
              </div>
            </BentoCard>
          </div>

          {/* Right: Clean Contact Form (Mailto-backed, no fake backend) */}
          <BentoCard className="contact-form-bento" delay={0.1} spotlightColor="rgba(56, 189, 248, 0.16)">
            <div className="form-card-head">
              <div className="window-dots" aria-hidden="true">
                <span className="wdot wdot-red" />
                <span className="wdot wdot-yellow" />
                <span className="wdot wdot-green" />
              </div>
              <span className="form-card-filename">contact.message</span>
            </div>

            {sent ? (
              <div className="form-success-panel">
                <div className="success-icon-ring">
                  <CheckCircle2 size={28} />
                </div>
                <h3>Email draft opened</h3>
                <p>
                  Thanks, {formData.name}. Your message has been pre-filled in your default mail client so you can send it directly to {personalInfo.email}.
                </p>
                <button
                  type="button"
                  className="btn-glass-secondary btn-sm"
                  onClick={() => {
                    setSent(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid-2">
                  <label className="field-group">
                    <span className="field-label">Name *</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="field-control"
                      required
                    />
                  </label>
                  <label className="field-group">
                    <span className="field-label">Email *</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="field-control"
                      required
                    />
                  </label>
                </div>

                <label className="field-group">
                  <span className="field-label">Subject</span>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project collaboration, internship, or hello"
                    className="field-control"
                  />
                </label>

                <label className="field-group">
                  <span className="field-label">Message *</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a bit about what you're building or looking for..."
                    className="field-control field-textarea"
                    required
                  />
                </label>

                {error && (
                  <p className="form-error-msg" role="alert">
                    {error}
                  </p>
                )}

                <div className="form-footer-row">
                  <span className="form-hint">Opens your email client pre-filled</span>
                  <MagneticButton type="submit" className="btn-primary-glow btn-sm">
                    <Send size={14} />
                    <span>Send Message</span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
