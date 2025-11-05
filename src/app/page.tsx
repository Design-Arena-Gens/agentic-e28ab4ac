"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

type Theme = "dark" | "light";

const spotlightTopics = [
  {
    title: "Systems Thinking",
    description: "Practical heuristics for navigating interdependent domains and feedback-heavy environments.",
    updated: "Updated 2h ago",
  },
  {
    title: "Frontier Models",
    description: "Latest interpretability research, alignment briefs, and capability snapshots distilled from labs.",
    updated: "Curated daily",
  },
  {
    title: "Emergent Behavior",
    description: "Field reports on unexpected model behaviors across reasoning, tool-use, and long-horizon planning.",
    updated: "New this week",
  },
];

const releaseNotes = [
  {
    tag: "Release",
    title: "Autonomous briefs",
    detail: "Context packs now include provenance trails and bias signals.",
  },
  {
    tag: "Changelog",
    title: "Vector scope",
    detail: "Synced 14 new knowledge graphs from open research archives.",
  },
  {
    tag: "Signal",
    title: "Realtime co-pilot",
    detail: "Collaborative annotation layer (alpha) is available to invited workspaces.",
  },
];

const quickPrompts = [
  "Map the LLM evaluation landscape in 5 bullet points.",
  "Summarize Anthropic's latest policy brief with tradeoffs.",
  "Compare agentic planning stacks for enterprise use.",
];

export default function Home() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    return (window.localStorage.getItem("grokpedia-theme") as Theme | null) ?? "dark";
  });
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("grokpedia-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const themeLabel = useMemo(() => (theme === "dark" ? "Switch to light mode" : "Switch to dark mode"), [theme]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;
    // Placeholder for future routing. Keeps focus on minimal interface for now.
    if (typeof window !== "undefined") {
      window.alert(`Launching Grokpedia search for: ${query.trim()}`);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoGlyph} />
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>Grokpedia</span>
            <span className={styles.logoVersion}>v0.1</span>
          </div>
        </div>
        <button
          type="button"
          className={styles.themeToggle}
          onClick={toggleTheme}
          aria-label={themeLabel}
        >
          <span className={styles.toggleTrack}>
            <span className={styles.toggleThumb} data-theme={theme} />
          </span>
          <span className={styles.themeLabel}>{theme === "dark" ? "Dark" : "Light"}</span>
        </button>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.heroTag}>Knowledge operating surface</span>
          <h1 className={styles.heroTitle}>Minimal interface. Maximum signal.</h1>
          <p className={styles.heroSubtitle}>
            Grokpedia distills complex research streams into navigable knowledge threads. Search once, explore without friction.
          </p>

          <form className={styles.search} onSubmit={handleSearch}>
            <label className={styles.searchField}>
              <input
                type="search"
                autoComplete="off"
                placeholder="Search research, people, labs, or upload a brief…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <span className={styles.searchShortcut}>CTRL + K</span>
            </label>
            <button type="submit" className={styles.searchButton}>
              Search
            </button>
          </form>

          <div className={styles.searchHints}>
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className={styles.hint}
                onClick={() => setQuery(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        </section>

        <section className={styles.dashboard}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>Spotlight dossiers</span>
              <span className={styles.panelMeta}>Curated by signal weight</span>
            </div>
            <ul className={styles.spotlightList}>
              {spotlightTopics.map((topic) => (
                <li key={topic.title} className={styles.spotlightItem}>
                  <div>
                    <p className={styles.spotlightTitle}>{topic.title}</p>
                    <p className={styles.spotlightDescription}>{topic.description}</p>
                  </div>
                  <span className={styles.spotlightUpdated}>{topic.updated}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>Operational log</span>
              <span className={styles.panelMeta}>Last 24 hours</span>
            </div>
            <ul className={styles.releaseList}>
              {releaseNotes.map((entry) => (
                <li key={entry.title} className={styles.releaseItem}>
                  <span className={styles.releaseTag}>{entry.tag}</span>
                  <div>
                    <p className={styles.releaseTitle}>{entry.title}</p>
                    <p className={styles.releaseDetail}>{entry.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerLeft}>
          <span className={styles.footerAccent} />
          <span>Latency-aware. Citation-first. Transparent lineage.</span>
        </div>
        <div className={styles.footerRight}>
          <span>Private beta access</span>
          <span className={styles.footerDivider} />
          <span>grokpedia@labs.studio</span>
        </div>
      </footer>
    </div>
  );
}
