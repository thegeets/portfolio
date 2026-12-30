import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, FacebookIcon, InstagramIcon } from "./Icons";
import { personalInfo } from "../data/personalInfo";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="section-inner">
        <div className="footer-main">
          <div className="footer-identity">
            <div className="footer-brand-row">
              <span className="site-brand-mark sm" aria-hidden="true">
                <span className="mark-g">G</span>
                <span className="mark-p">P</span>
              </span>
              <span className="footer-name">{personalInfo.name}</span>
            </div>
            <p className="footer-tagline">
              Full Stack MERN Stack Developer · BSc CSIT at SOCH College of IT, Pokhara, Nepal.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={personalInfo.emailLink}
              className="footer-icon-link"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>
            <a
              href={personalInfo.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="Facebook"
            >
              <FacebookIcon size={17} />
            </a>
            <a
              href={personalInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="Instagram"
            >
              <InstagramIcon size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {personalInfo.name}. Crafted with React &amp; Framer Motion.
          </p>

          <button type="button" className="back-to-top-btn" onClick={scrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
