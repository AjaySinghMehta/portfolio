import { useEffect, useRef, useState } from "react";
import { profile, projects, stages } from "./content";
import { legacyProjects } from "./legacy-projects";
import { revisionTwoProjects } from "./revision-two-projects";
import "./portfolio.css";
import ThemePicker from "./ThemePicker";
import Companion from "./Companion";
import ProjectGallery from "./ProjectGallery";
import "./visual-polish.css";
import {
  loadProjects,
  PROJECT_STORAGE_KEY,
  serializeProjects,
  type Project,
} from "./project-model";

export default function Portfolio() {
  const [chatDocked, setChatDocked] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("section-arrived");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(".section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const [collection, setCollection] = useState(() =>
    loadProjects(projects, legacyProjects, revisionTwoProjects),
  );
  const [navigationToken, setNavigationToken] = useState(0);
  function saveProjects(next: Project[]) {
    try {
      localStorage.setItem(PROJECT_STORAGE_KEY, serializeProjects(next));
      setCollection({ projects: next, warning: "" });
      return true;
    } catch {
      setCollection({
        projects: next,
        warning:
          "Project changes are in memory only. Open the studio and export a backup before closing this page.",
      });
      return false;
    }
  }
  const [stage, setStage] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [motion, setMotion] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [studioTaps, setStudioTaps] = useState(0);
  const lastStudioTap = useRef(0);
  useEffect(() => {
    if (!studioTaps) return;
    const timeout = window.setTimeout(() => setStudioTaps(0), 2400);
    return () => window.clearTimeout(timeout);
  }, [studioTaps]);
  function tapSignature() {
    const now = performance.now();
    const count = now - lastStudioTap.current < 2400 ? studioTaps + 1 : 1;
    lastStudioTap.current = now;
    setStudioTaps(count === 7 ? 0 : count);
    if (count === 7) setEditorOpen(true);
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <div
      className={`portfolio ${motion ? "" : "motion-paused"} ${chatDocked ? "chat-engaged" : ""}`}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header-bar">
        <header className="header shell">
          <a href="#" className="wordmark" aria-label="Ajay Singh Mehta, home">
            <span className="brand-symbol">
              a<span>m</span>
            </span>
            <span>
              AJAY MEHTA<span className="brand-sub">AI ENGINEER</span>
            </span>
          </a>
          <ThemePicker />
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav
            id="main-nav"
            aria-label="Main navigation"
            className={menuOpen ? "nav open" : "nav"}
          >
            {[
              ["Work", "#work"],
              ["Approach", "#approach"],
              ["About", "#about"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="nav-contact"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Let’s talk <span aria-hidden="true">+</span>
            </a>
          </nav>
        </header>
      </div>
      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-topline">
            <span>CONVERSATIONAL AI · AGENT SYSTEMS</span>
            <span>DELHI, INDIA / BUILDING FOR REAL PEOPLE</span>
          </div>
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Hi, I’m Ajay.</p>
              <h1 id="hero-title">
                AI that listens.
                <br />
                <span>Systems that act.</span>
              </h1>
              <p className="hero-description">
                I build AI systems that listen, reason, and respond. From
                multilingual voice agents to the infrastructure that makes
                conversations work.
              </p>
              <div className="hero-disciplines">
                <span>VOICE AI</span>
                <span>AGENT SYSTEMS</span>
                <span>REAL-TIME SOFTWARE</span>
              </div>
              <div className="hero-actions">
                <a href="#work" className="button primary">
                  Explore my work <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="/resume/Ajay_Singh_Mehta_AI_Engineer.docx"
                  className="text-link"
                  download
                >
                  Download resume <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <Companion
              docked={chatDocked}
              onDock={setChatDocked}
              motion={motion}
              catalog={collection.projects}
              onProjectNavigate={() => setNavigationToken((n) => n + 1)}
            />
          </div>
          <div className="hero-bottom">
            <span>
              Currently building at <strong>Anuvadini AI</strong>
            </span>
            <a href="#work">
              A closer look <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <div className="expertise-strip">
          <div className="shell">
            <span>Voice AI</span>
            <i>✳</i>
            <span>Agentic workflows</span>
            <i>✳</i>
            <span>Real-time systems</span>
            <i>✳</i>
            <span>LLM infrastructure</span>
          </div>
        </div>
        <ProjectGallery
          projects={collection.projects}
          onSave={saveProjects}
          warning={collection.warning}
          navigationToken={navigationToken}
          editorOpen={editorOpen}
          onEditorClose={() => setEditorOpen(false)}
        />
        <section
          className="approach section"
          id="approach"
          aria-labelledby="approach-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">UNDER THE HOOD</p>
                <h2 id="approach-title">
                  A conversation.
                  <br />
                  <span>A system behind it.</span>
                </h2>
              </div>
              <p>
                Good voice AI is more than a model.
                <br />
                Explore the decisions between each turn.
              </p>
            </div>
            <div className="pipeline-panel">
              <div className="panel-label">
                <span>INTERACTIVE ARCHITECTURE</span>
                <span>Illustrative simulation · no live AI</span>
              </div>
              <div
                className="pipeline"
                role="group"
                aria-label="Explore pipeline stages"
              >
                {stages.map((s, i) => (
                  <button
                    key={s.name}
                    className={stage === i ? "stage active" : "stage"}
                    aria-pressed={stage === i}
                    onClick={() => setStage(i)}
                  >
                    <span className="stage-icon" aria-hidden="true">
                      {["≋", "✳", "⌘", "◉"][i]}
                    </span>
                    <strong>{s.name}</strong>
                    <small>{s.label}</small>
                  </button>
                ))}
              </div>
              <div className="stage-detail" aria-live="polite">
                <div>
                  <p className="eyebrow">{stages[stage].label}</p>
                  <h3>{stages[stage].name} with context.</h3>
                  <p>{stages[stage].text}</p>
                </div>
                <div className="trace">
                  <span>EXAMPLE TURN / {stages[stage].name.toUpperCase()}</span>
                  <code>{stages[stage].log}</code>
                  <button
                    className="text-link"
                    onClick={() => setStage((stage + 1) % stages.length)}
                  >
                    {stage === 3 ? "Restart walkthrough" : "Next stage"}{" "}
                    <span aria-hidden="true">+</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="principles">
              <p>
                <span>Control the flow.</span> Let models interpret language.
                Let validated workflows own important actions.
              </p>
              <p>
                <span>Measure each stage.</span> Inspect recognition, inference,
                synthesis, and playback separately.
              </p>
              <p>
                <span>Expect interruptions.</span> Design for pauses, barge-in,
                stale audio, and imperfect inputs.
              </p>
            </div>
          </div>
        </section>
        <section
          className="section shell about"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="about-intro">
            <p className="eyebrow">THE ENGINEER BEHIND THE SYSTEM</p>
            <h2 id="about-title">
              Curious by nature.
              <br />
              <span>Hands-on by default.</span>
            </h2>
            <p>
              I’m {profile.name}, an AI engineer based in Delhi. My work lives
              where language models meet real people: phone calls, multilingual
              conversations, and the workflows behind them.
            </p>
            <p>
              I work across Python and Go backends, real-time audio, model
              serving, and Azure VM deployment. I care about the details that
              make a system useful: context, turn handling, reliable
              integrations, and knowing what happens when things go wrong.
            </p>
            <div className="education">
              <span>B.Tech · Computer Science & Engineering</span>
              <span>BTKIT (KEC) · 2019–2023</span>
            </div>
          </div>
          <div className="experience">
            <p className="eyebrow">EXPERIENCE</p>
            <article>
              <div className="experience-top">
                <span className="company-mark">A</span>
                <span>APR 2026 — PRESENT</span>
              </div>
              <h3>Anuvadini AI</h3>
              <p className="role">Software Development Engineer, AI/ML</p>
              <p>
                Building multilingual IVR, streaming voice pipelines,
                conversational workflows, and GPU-backed LLM serving.
              </p>
              <div className="tags">
                <span>Voice orchestration</span>
                <span>vLLM</span>
                <span>Azure</span>
              </div>
            </article>
            <article>
              <div className="experience-top">
                <span className="company-mark vox">V</span>
                <span>FEB 2025 — MAR 2026</span>
              </div>
              <h3>Voxiflow</h3>
              <p className="role">Software Developer</p>
              <p>
                Worked on real-time voice agents, prompt experiments, provider
                selection, TTS fallbacks, and API integrations.
              </p>
            </article>
          </div>
        </section>
        <section
          id="toolkit"
          className="section shell toolkit"
          aria-labelledby="toolkit-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">MY TOOLKIT</p>
              <h2 id="toolkit-title">
                From model
                <br />
                <span>to working system.</span>
              </h2>
            </div>
            <p>
              The tools I use, organized by
              <br />
              the problems they help solve.
            </p>
          </div>
          <div className="skill-grid">
            {[
              {
                title: "Voice & real-time",
                description:
                  "Streaming conversations, from audio input to playback.",
                tags: [
                  "Azure Speech",
                  "LiveKit",
                  "WebRTC",
                  "STT / TTS",
                  "VAD",
                  "Barge-in",
                ],
                symbol: "≋",
                projectId: "voice",
                projectLabel: "See the voice system",
              },
              {
                title: "AI & orchestration",
                description:
                  "Context, intent, retrieval, and model integration.",
                tags: [
                  "LLM integration",
                  "Prompt engineering",
                  "RAG · in progress",
                  "Embeddings",
                  "Agent workflows",
                ],
                symbol: "✳",
                projectId: "retrieval",
                projectLabel: "Explore the knowledge layer",
              },
              {
                title: "Backend & inference",
                description:
                  "The runtime and infrastructure behind the experience.",
                tags: [
                  "Python",
                  "Go",
                  "FastAPI",
                  "asyncio",
                  "WebSockets",
                  "vLLM",
                  "Docker",
                  "Azure GPU",
                  "Azure VMs",
                  "PostgreSQL",
                  "MongoDB",
                ],
                symbol: "⌘",
                projectId: "realtime",
                projectLabel: "See the realtime backend",
              },
            ].map((s) => (
              <article key={s.title}>
                <span className="skill-symbol" aria-hidden="true">
                  {s.symbol}
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  className="toolkit-project-link"
                  href={
                    collection.projects.some((p) => p.id === s.projectId)
                      ? `#project-${s.projectId}`
                      : "#work"
                  }
                  onClick={() => setNavigationToken((n) => n + 1)}
                >
                  {s.projectLabel} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <div className="beyond">
            <span className="eyebrow">BEYOND VOICE</span>
            <div>
              <h3>Software that connects the dots.</h3>
              <p>
                Android calling work on Hyped Messenger: Picture-in-Picture, FCM
                incoming calls, and call-state handling. My wider project
                interests include data exploration, SQL, and analytics.
              </p>
            </div>
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub ↗
            </a>
          </div>
        </section>
        <section
          className="contact shell"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div>
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
            <h2 id="contact-title">
              Let’s build
              <br />
              <span>something useful.</span>
            </h2>
            <p>
              AI engineering, voice systems, or a thoughtful technical
              conversation.
              <br />
              I’d love to hear what you’re working on.
            </p>
            <a className="button primary" href={`mailto:${profile.email}`}>
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-aside">
            <span>GET IN TOUCH</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button onClick={copyEmail} className="text-link">
              {copied ? "Email copied ✓" : "Copy email"}
            </button>
            <p className="copy-status" role="status">
              {copyError
                ? "Copy unavailable. Select the email address above or open it in your mail app."
                : copied
                  ? "Ready to paste into your mail app."
                  : ""}
            </p>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="/resume/Ajay_Singh_Mehta_AI_Engineer.docx" download>
                Resume ↓
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <button className="footer-signature" onClick={tapSignature}>
          © {new Date().getFullYear()} {profile.name}
        </button>
        {studioTaps >= 4 && (
          <span className="studio-unlock-hint" role="status">
            {7 - studioTaps} more taps to open project studio.
          </span>
        )}
        <span className="footer-motto">Designed with intention. Built with curiosity.</span>
        <button onClick={() => setMotion(!motion)} aria-pressed={!motion}>
          {motion ? "Pause motion" : "Enable motion"}
        </button>
        <a href="#">Back to top ↑</a>
      </footer>
    </div>
  );
}
