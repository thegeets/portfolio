import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Layers, Briefcase, Route, Mail, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#hero", id: "hero", icon: Home },
  { label: "About", href: "#about", id: "about", icon: User },
  { label: "Expertise", href: "#expertise", id: "expertise", icon: Layers },
  { label: "Projects", href: "#projects", id: "projects", icon: Briefcase },
  { label: "Journey", href: "#journey", id: "journey", icon: Route },
  { label: "Contact", href: "#contact", id: "contact", icon: Mail }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", "about", "expertise", "skills", "projects", "journey", "certificates", "github", "contact"];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const mapToNav = {
      hero: "hero",
      about: "about",
      expertise: "expertise",
      skills: "expertise",
      projects: "projects",
      journey: "journey",
      certificates: "journey",
      github: "journey",
      contact: "contact"
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const id = visible[0].target.id;
          setActiveId(mapToNav[id] || id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
        <div className="site-header-inner">
          {/* Left: Minimal GP Monogram */}
          <a
            href="#hero"
            className="site-brand"
            onClick={(e) => scrollTo(e, "#hero")}
            aria-label="Geeta Poudel home"
          >
            <span className="site-brand-mark" aria-hidden="true">
              <span className="mark-g">G</span>
              <span className="mark-p">P</span>
            </span>
          </a>

          {/* Center: Floating Glass Pill Navigation */}
          <nav className="pill-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map(({ label, href, id, icon: Icon }) => {
              const isActive = activeId === id;
              return (
                <a
                  key={id}
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  className={`pill-nav-link ${isActive ? "is-active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-pill-bg"
                      className="pill-nav-active-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <Icon size={14} className="pill-nav-icon" />
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Compact Mobile Toggle / Desktop Spacer */}
          <div className="site-header-right">
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="header-cta-mini"
            >
              <span className="status-dot-sm" aria-hidden="true" />
              <span>Hire Me</span>
            </a>

            <button
              type="button"
              className="mobile-nav-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              className="mobile-sheet"
              aria-label="Mobile Navigation"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-sheet-links">
                {NAV_ITEMS.map(({ label, href, id, icon: Icon }) => {
                  const isActive = activeId === id;
                  return (
                    <a
                      key={id}
                      href={href}
                      onClick={(e) => scrollTo(e, href)}
                      className={`mobile-sheet-link ${isActive ? "is-active" : ""}`}
                    >
                      <Icon size={17} />
                      <span>{label}</span>
                    </a>
                  );
                })}
              </div>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, "#contact")}
                className="mobile-sheet-cta"
              >
                <span className="status-dot-sm" aria-hidden="true" />
                <span>Start a Conversation</span>
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
