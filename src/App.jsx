import { MotionConfig } from "framer-motion";
import TechBackgroundCanvas from "./components/TechBackgroundCanvas";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certificates from "./sections/Certificates";
import GitHubActivity from "./sections/GitHubActivity";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import TerminalModal from "./components/TerminalModal";
import "./App.css";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-app">
        <ScrollProgress />
        <TechBackgroundCanvas />
        <Navbar />

        <main id="main-content" className="portfolio-main">
          <Hero />
          <About />
          <Expertise />
          <Skills />
          <Projects />
          <Education />
          <Certificates />
          <GitHubActivity />
          <Contact />
        </main>

        <Footer />
        <TerminalModal />
      </div>
    </MotionConfig>
  );
}
