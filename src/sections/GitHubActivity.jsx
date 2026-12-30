import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitCommit, FolderGit2, Globe } from "lucide-react";
import { GithubIcon } from "../components/Icons";
import BentoCard from "../components/BentoCard";
import { githubProfile } from "../data/github";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function groupIntoWeeks(days) {
  if (!days || days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks = [];
  let current = [];

  const firstDay = new Date(`${sorted[0].date}T00:00:00`).getDay();
  for (let i = 0; i < firstDay; i++) {
    current.push(null);
  }

  for (const day of sorted) {
    current.push(day);
    if (current.length === 7) {
      weeks.push(current);
      current = [];
    }
  }
  if (current.length > 0) {
    while (current.length < 7) current.push(null);
    weeks.push(current);
  }
  return weeks;
}

export default function GitHubActivity() {
  const [contributions, setContributions] = useState([]);
  const [totalLastYear, setTotalLastYear] = useState(null);
  const [status, setStatus] = useState("loading");
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(githubProfile.contributionsApi, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.contributions)) {
          setContributions(data.contributions);
          const total =
            typeof data.total?.lastYear === "number"
              ? data.total.lastYear
              : data.contributions.reduce((sum, d) => sum + (d.count || 0), 0);
          setTotalLastYear(total);
          setStatus("ready");
        } else {
          setStatus("error");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const weeks = useMemo(() => groupIntoWeeks(contributions), [contributions]);

  const monthLabels = useMemo(() => {
    const labels = [];
    let lastMonth = -1;
    weeks.forEach((week, wi) => {
      const valid = week.find(Boolean);
      if (!valid) return;
      const month = new Date(`${valid.date}T00:00:00`).getMonth();
      if (month !== lastMonth) {
        labels.push({ weekIndex: wi, label: MONTHS[month] });
        lastMonth = month;
      }
    });
    return labels;
  }, [weeks]);

  return (
    <section id="github" className="portfolio-section" aria-label="GitHub Activity">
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
              <span className="eyebrow-num">07</span>
              <span className="eyebrow-sep">/</span>
              <span>GITHUB ACTIVITY</span>
            </span>
            <h2 className="section-title">Open source &amp; commits.</h2>
          </div>

          <a
            href={githubProfile.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass-secondary btn-sm"
          >
            <GithubIcon size={15} />
            <span>@{githubProfile.username}</span>
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <div className="github-bento-layout">
          {/* Profile Summary Card */}
          <BentoCard className="github-profile-card" spotlightColor="rgba(139, 92, 246, 0.18)">
            <div className="gh-profile-top">
              <img
                src={githubProfile.avatarUrl}
                alt={`${githubProfile.displayName} GitHub avatar`}
                className="gh-avatar"
                loading="lazy"
              />
              <div>
                <h3 className="gh-display-name">{githubProfile.displayName}</h3>
                <a
                  href={githubProfile.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-handle"
                >
                  github.com/{githubProfile.username}
                </a>
              </div>
            </div>

            <p className="gh-bio">{githubProfile.bio}</p>

            <div className="gh-stats-row">
              <div className="gh-stat-box">
                <FolderGit2 size={14} className="gh-stat-icon" />
                <span className="gh-stat-value">{githubProfile.publicReposCount}</span>
                <span className="gh-stat-label">Public Repos</span>
              </div>
              <div className="gh-stat-box">
                <GitCommit size={14} className="gh-stat-icon" />
                <span className="gh-stat-value">
                  {totalLastYear !== null ? totalLastYear : "—"}
                </span>
                <span className="gh-stat-label">Last Year</span>
              </div>
            </div>
          </BentoCard>

          {/* Live Contribution Calendar */}
          <BentoCard className="github-calendar-card" delay={0.08} spotlightColor="rgba(56, 189, 248, 0.14)">
            <div className="gh-cal-header">
              <div>
                <h3 className="gh-cal-title">Contribution Activity</h3>
                <p className="gh-cal-sub">
                  {status === "ready" && totalLastYear !== null
                    ? `${totalLastYear} contributions in the last 12 months`
                    : status === "loading"
                      ? "Fetching live GitHub contributions…"
                      : "Live contribution graph unavailable right now — visit GitHub directly."}
                </p>
              </div>
              {hovered && (
                <div className="gh-hover-readout">
                  <span className="gh-hover-count">{hovered.count}</span>{" "}
                  {hovered.count === 1 ? "contribution" : "contributions"} on {hovered.date}
                </div>
              )}
            </div>

            {status === "ready" && weeks.length > 0 ? (
              <div className="gh-heatmap-scroll">
                <div className="gh-months-row" style={{ gridTemplateColumns: `repeat(${weeks.length}, 10.5px)` }}>
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.weekIndex}`}
                      className="gh-month-label"
                      style={{ gridColumn: `${m.weekIndex + 1} / span 4` }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div className="gh-heatmap-grid" role="img" aria-label="GitHub contribution heatmap for thegeets">
                  {weeks.map((week, wi) => (
                    <div key={wi} className="gh-week-col">
                      {week.map((day, di) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            className={`gh-cell level-${Math.min(4, day.level || 0)}`}
                            aria-label={`${day.count} contributions on ${day.date}`}
                            onMouseEnter={() => setHovered(day)}
                            onMouseLeave={() => setHovered(null)}
                            onFocus={() => setHovered(day)}
                            onBlur={() => setHovered(null)}
                          />
                        ) : (
                          <span key={`empty-${wi}-${di}`} className="gh-cell is-empty" />
                        )
                      )}
                    </div>
                  ))}
                </div>

                <div className="gh-legend-row">
                  <span>Less</span>
                  <span className="gh-cell level-0" />
                  <span className="gh-cell level-1" />
                  <span className="gh-cell level-2" />
                  <span className="gh-cell level-3" />
                  <span className="gh-cell level-4" />
                  <span>More</span>
                </div>
              </div>
            ) : status === "loading" ? (
              <div className="gh-skeleton-grid" aria-hidden="true">
                {Array.from({ length: 140 }).map((_, i) => (
                  <span key={i} className="gh-skeleton-cell" />
                ))}
              </div>
            ) : (
              <a
                href={githubProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gh-fallback-link"
              >
                <span>View full activity on GitHub</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </BentoCard>
        </div>

        {/* Selected Real Public Repositories */}
        <div className="gh-repos-grid">
          {githubProfile.featuredRepos.map((repo, idx) => (
            <BentoCard key={repo.name} className="gh-repo-card" delay={0.05 * idx}>
              <div className="gh-repo-head">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-repo-name"
                >
                  <FolderGit2 size={15} />
                  <span>{repo.name}</span>
                </a>
                <div className="gh-repo-links">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-mini-link"
                      aria-label={`Live demo of ${repo.name}`}
                      title="Live Demo"
                    >
                      <Globe size={14} />
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gh-mini-link"
                    aria-label={`Open ${repo.name} on GitHub`}
                    title="View Repository"
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <p className="gh-repo-desc">{repo.description}</p>
              <span className="gh-repo-lang">
                <span className="lang-dot" aria-hidden="true" />
                <span>{repo.language}</span>
              </span>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
