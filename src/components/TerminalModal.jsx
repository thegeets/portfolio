import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, CornerDownLeft } from "lucide-react";
import { personalInfo } from "../data/personalInfo";
import { projectsData } from "../data/projects";
import { techStackData } from "../data/skills";

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  whoami     → Quick intro about Geeta",
    "  projects   → View live MERN projects",
    "  skills     → List frontend, backend, DB & tools",
    "  education  → BSc CSIT academic info",
    "  github     → GitHub profile link",
    "  contact    → Email & social profiles",
    "  clear      → Clear terminal output"
  ],
  whoami: () => [
    `${personalInfo.name} — ${personalInfo.role}`,
    `Education: ${personalInfo.education}`,
    `College: ${personalInfo.college}`,
    "Focus: Building clean, responsive, full-stack web apps."
  ],
  projects: () =>
    projectsData.flatMap((p, i) => [
      `0${i + 1}. ${p.title} (${p.category})`,
      `    Live: ${p.liveUrl}`,
      `    Repo: ${p.githubUrl}`
    ]),
  skills: () =>
    techStackData.map(
      (cat) => `${cat.category.padEnd(10, " ")} → ${cat.items.map((i) => i.name).join(", ")}`
    ),
  education: () => [
    "2080 BS — Started BSc CSIT, Tribhuvan University",
    "Current — Pursuing BSc CSIT (6th Semester) at SOCH College of IT, Pokhara",
    "Earlier — Completed +2 Science at Balodaya Secondary School"
  ],
  github: () => [
    `GitHub: ${personalInfo.socials.github}`,
    "Public repos: phewa-glow, smart-college-complaint-system-, portfolio & more."
  ],
  contact: () => [
    `Email:    ${personalInfo.email}`,
    `LinkedIn: ${personalInfo.socials.linkedin}`,
    `GitHub:   ${personalInfo.socials.github}`
  ]
};

const QUICK_CHIPS = ["whoami", "projects", "skills", "education", "contact", "clear"];

export default function TerminalModal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", text: "geeta.dev interactive shell — type 'help' or tap a command below." }
  ]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([{ type: "system", text: "Terminal cleared. Type 'help' for commands." }]);
      setInput("");
      return;
    }

    const fn = COMMANDS[cmd];
    const output = fn
      ? fn()
      : [`Command not found: '${cmd}'. Try 'help', 'whoami', 'projects', or 'skills'.`];

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: `$ ${cmd}` },
      ...output.map((line) => ({ type: fn ? "out" : "err", text: line }))
    ]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <>
      {/* Floating Signature Terminal Button */}
      <button
        type="button"
        className="floating-terminal-btn"
        onClick={() => setOpen(true)}
        aria-label="Open interactive developer terminal"
        title="Open interactive terminal"
      >
        <Terminal size={17} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="terminal-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Interactive developer terminal"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="terminal-dialog-bar">
                <div className="window-dots" aria-hidden="true">
                  <span className="wdot wdot-red" />
                  <span className="wdot wdot-yellow" />
                  <span className="wdot wdot-green" />
                </div>
                <span className="terminal-dialog-title">geeta@portfolio ~ zsh</span>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setOpen(false)}
                  aria-label="Close terminal"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="terminal-dialog-body">
                {history.map((item, idx) => (
                  <div key={idx} className={`term-line term-${item.type}`}>
                    {item.text}
                  </div>
                ))}
                <div ref={endRef} />
              </div>

              <div className="terminal-chips">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="term-chip"
                    onClick={() => runCommand(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="terminal-input-row">
                <span className="term-prompt">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a command (e.g. help)"
                  className="term-input"
                  autoComplete="off"
                  spellCheck="false"
                />
                <button type="submit" className="term-submit" aria-label="Run command">
                  <CornerDownLeft size={14} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
