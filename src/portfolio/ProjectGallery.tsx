import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiX,
  FiSearch,
  FiHeadphones,
  FiCpu,
  FiLayers,
  FiBarChart2,
  FiGithub,
  FiPlus,
  FiEdit2,
  FiDownload,
  FiUpload,
} from "react-icons/fi";
import {
  categories,
  statuses,
  parseProjects,
  serializeProjects,
  type Project,
} from "./project-model";
import "./projects.css";
import ProjectPreview from "./ProjectPreview";
import { projects as starterProjects } from "./content";
import "./project-shelf.css";

const icons = [FiHeadphones, FiCpu, FiLayers, FiBarChart2];
function ProjectIcon({ category }: { category: string }) {
  const Icon =
    icons[
      Math.max(0, categories.indexOf(category as (typeof categories)[number]))
    ];
  return <Icon aria-hidden="true" />;
}

// Native modal gives Escape, focus containment, and background inertness without a UI dependency.
function Modal({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
      document.body.style.overflow = old;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`project-dialog ${wide ? "editor-dialog" : ""}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-header">
        <span>{title}</span>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label={`Close ${title}`}
        >
          <FiX />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Card({
  project: p,
  index,
  onOpen,
  preview = false,
}: {
  project: Project;
  index: number;
  onOpen?: () => void;
  preview?: boolean;
}) {
  return (
    <article
      id={preview ? undefined : `project-${p.id}`}
      className={`work-card ${p.id === "voice" && !preview ? "work-featured" : ""}`}
    >
      <div className="work-card-main">
        {p.id !== "voice" && (
          <ProjectPreview id={p.id} onOpen={preview ? undefined : onOpen} />
        )}
        <div className="work-card-top">
          <span className="project-glyph">
            <ProjectIcon category={p.category} />
          </span>
          <span>{p.category}</span>
          <span className="work-index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="work-card-copy">
          <p className="work-status">
            <span />
            {p.status}
          </p>
          <h3>{p.name || "Your project name"}</h3>
          <p>
            {p.description ||
              "A short explanation of what it does and who it helps."}
          </p>
        </div>
        <div className="work-contribution">
          <span>MY FOCUS</span>
          <p>
            {p.role ||
              (p.category === "Voice AI"
                ? "Voice orchestration & integration"
                : "Knowledge & retrieval engineering")}
          </p>
        </div>
        <div className="work-card-bottom">
          <div className="work-tags">
            {p.tags.slice(0, 4).map((t) => (
              <span key={t}>{t}</span>
            ))}
            {p.tags.length > 4 && <span>+{p.tags.length - 4}</span>}
          </div>
          <button
            disabled={preview}
            className="case-link"
            onClick={onOpen}
            aria-label={`Explore ${p.name}`}
          >
            <span>Explore project</span>
            <FiArrowUpRight />
          </button>
        </div>
      </div>
      {p.id === "voice" && !preview && <VoicePreview />}
    </article>
  );
}

function VoicePreview() {
  const [scenario, setScenario] = useState(0);
  const examples = [
    {
      caller: "I’m looking for an internship.",
      response: "Which city would you like to work in?",
      event: "intent: internship_search",
      action: "Ask for the missing location",
      note: "The model interprets the request. The workflow checks which information is still missing.",
    },
    {
      caller: "Wait, I meant Delhi.",
      response: "Got it — let’s use Delhi.",
      event: "speech_started → cancel + clear",
      action: "Stop the old response. Handle the new turn.",
      note: "An interruption cancels generation and clears queued audio, so the caller can take the turn back.",
    },
  ];
  const example = examples[scenario];
  return (
    <div className="voice-preview">
      <div className="voice-preview-label">
        <FiHeadphones />
        <span>A CONVERSATION, UNPACKED</span>
        <span className="demo-badge">Interactive example</span>
      </div>
      <div
        className="scenario-tabs"
        role="group"
        aria-label="Explore a voice scenario"
      >
        <button aria-pressed={scenario === 0} onClick={() => setScenario(0)}>
          Find an internship
        </button>
        <button aria-pressed={scenario === 1} onClick={() => setScenario(1)}>
          Interrupt a reply
        </button>
      </div>
      <div className="scenario-content" key={scenario} aria-live="polite">
        <div className="example-turn caller">
          <span>CALLER</span>
          <p>{example.caller}</p>
        </div>
        <div className="decision-event">
          <FiCpu />
          <div>
            <code>{example.event}</code>
            <strong>{example.action}</strong>
          </div>
        </div>
        <div className="example-turn assistant">
          <span>ASSISTANT</span>
          <p>{example.response}</p>
        </div>
        <p className="scenario-note">{example.note}</p>
      </div>
      <p className="demo-note">
        Illustrative flow · no call, recording, or live model
      </p>
    </div>
  );
}

function CaseStudy({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <Modal title="Project case study" onClose={onClose}>
      <ProjectPreview id={p.id} />
      <div className="case-intro">
        <span className="eyebrow">
          {p.category} / {p.status}
        </span>
        <h2>{p.name}</h2>
        <p>{p.title}</p>
        <div className="work-tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
      <div className="case-content">
        {[
          ["01", "The problem", p.challenge],
          ["02", "My contribution", p.contribution],
          ["03", "The engineering decision", p.tradeoff],
          ["04", "Where it stands", p.outcome],
        ].map(([n, title, text]) => (
          <section key={n}>
            <span className="case-number">{n}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </section>
        ))}
      </div>
      <div className="case-footer">
        {p.repoUrl && (
          <a
            className="studio-button"
            href={p.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub /> Repository <FiArrowUpRight />
          </a>
        )}
        {p.demoUrl && (
          <a
            className="studio-button accent"
            href={p.demoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open demo <FiArrowUpRight />
          </a>
        )}
        {!p.repoUrl && !p.demoUrl && (
          <p>Code and demo links will appear here when available.</p>
        )}
        <button className="studio-button" onClick={onClose}>
          Back to projects
        </button>
      </div>
    </Modal>
  );
}

const emptyProject = (): Project => ({
  id: `project-${crypto.randomUUID()}`,
  name: "",
  title: "",
  category: categories[0],
  status: "In progress",
  role: "",
  description: "",
  tags: [],
  challenge: "",
  contribution: "",
  tradeoff: "",
  outcome: "",
  repoUrl: "",
  demoUrl: "",
});

function Editor({
  projects,
  onSave,
  onClose,
}: {
  projects: Project[];
  onSave: (p: Project[]) => boolean;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<Project>(emptyProject);
  const [tags, setTags] = useState("");
  const [selected, setSelected] = useState("");
  const [notice, setNotice] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const importFile = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<Project[] | null>(null);
  const [undo, setUndo] = useState<Project[] | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  function select(id: string) {
    const p = projects.find((p) => p.id === id) || emptyProject();
    setSelected(id);
    setDraft({
      ...p,
      role:
        p.role ||
        (p.category === "Voice AI"
          ? "Voice orchestration & integration"
          : "Knowledge & retrieval engineering"),
    });
    setTags(p.tags.join(", "));
    setNotice("");
  }
  function save() {
    try {
      const p = {
        ...draft,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const next = selected
        ? projects.map((item) => (item.id === selected ? p : item))
        : [...projects, p];
      const checked = parseProjects(serializeProjects(next));
      const persisted = onSave(checked);
      setSelected(p.id);
      if (persisted) {
        setNotice("Saved in this browser. Your project card is ready.");
      } else
        setNotice(
          "Browser storage is unavailable or full. Your changes are in this session only; export a backup now.",
        );
    } catch (error) {
      setNotice(
        error instanceof Error ? error.message : "Check the project fields.",
      );
    }
  }
  function exportAll() {
    const url = URL.createObjectURL(
      new Blob([serializeProjects(projects)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "ajay-portfolio-projects.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice(
      "Export requested. Check your downloads and keep the JSON file as a backup.",
    );
  }
  return (
    <Modal title="Project studio" onClose={onClose} wide>
      <div className="studio-intro">
        <div>
          <p className="eyebrow">YOUR WORK, YOUR WAY</p>
          <h2>Make room for what’s next.</h2>
          <p>
            Add a story, connect your links, and preview the card as you write.
          </p>
        </div>
        <span className="local-badge">Browser-local workspace</span>
      </div>
      <div className="studio-tools">
        <label className="project-select">
          Choose a project
          <select value={selected} onChange={(e) => select(e.target.value)}>
            <option value="">+ Create a new project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <button className="studio-button" onClick={exportAll}>
          <FiDownload /> Export all
        </button>
        <button
          className="studio-button"
          onClick={() => setImportOpen(!importOpen)}
        >
          <FiUpload /> Import
        </button>
      </div>
      <p className="storage-note">
        Changes stay on this browser and device. Export to back them up or move
        them. Publishing the collection to everyone requires a deployment or a
        backend.
      </p>
      {importOpen && (
        <div className="import-panel">
          <input
            ref={importFile}
            hidden
            type="file"
            accept=".json,application/json"
            aria-label="Import project file"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setPendingImport(null);
              try {
                if (file.size > 200_000)
                  throw new Error("Keep the project file below 200 KB.");
                const raw = await file.text();
                setImportText(raw);
                const parsed = parseProjects(raw);
                setPendingImport(parsed);
                setNotice(
                  `Validated ${parsed.length} projects. Review before replacing this collection.`,
                );
              } catch (error) {
                setNotice(
                  error instanceof Error
                    ? error.message
                    : "Could not read the file.",
                );
              }
              e.target.value = "";
            }}
          />
          <button
            className="studio-button import-file-button"
            onClick={() => importFile.current?.click()}
          >
            Choose JSON file
          </button>
          <label>
            Paste a portfolio JSON export
            <textarea
              value={importText}
              maxLength={200001}
              onChange={(e) => {
                setImportText(e.target.value);
                setPendingImport(null);
              }}
              rows={4}
            />
          </label>
          <button
            className="studio-button"
            onClick={() => {
              try {
                const parsed = parseProjects(importText);
                setPendingImport(parsed);
                setNotice(
                  `Validated ${parsed.length} projects. Review before replacing this collection.`,
                );
              } catch (e) {
                setNotice(e instanceof Error ? e.message : "Invalid JSON.");
              }
            }}
          >
            Validate import
          </button>
          {pendingImport && (
            <div>
              <p>
                Replace your current {projects.length} projects with{" "}
                {pendingImport.length}:{" "}
                {pendingImport.map((p) => p.name).join(", ")}.
              </p>
              <button
                className="studio-button accent"
                onClick={() => {
                  setUndo(projects);
                  const saved = onSave(pendingImport);
                  setPendingImport(null);
                  setImportOpen(false);
                  select("");
                  setNotice(
                    saved
                      ? "Collection imported. Undo is available below."
                      : "Imported for this session only. Storage is unavailable; export a backup.",
                  );
                }}
              >
                Replace collection
              </button>
            </div>
          )}
        </div>
      )}
      {notice && (
        <p className="studio-notice" role="status">
          {notice}
        </p>
      )}
      <form
        className="studio-layout"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <button
          className="studio-button mobile-preview-toggle"
          type="button"
          aria-expanded={previewOpen}
          onClick={() => setPreviewOpen(!previewOpen)}
        >
          {previewOpen ? "Hide card preview" : "Preview your card"}
        </button>
        <div className="studio-fields">
          <div className="field-pair">
            <label>
              Project name
              <input
                required
                maxLength={120}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Multilingual voice assistant"
              />
            </label>
            <label>
              Your role
              <input
                required
                maxLength={120}
                value={draft.role || ""}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                placeholder="e.g. Voice backend engineer"
              />
            </label>
          </div>
          <div className="field-pair">
            <label>
              Category
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value })
                }
              >
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Status
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            One-line takeaway
            <input
              required
              maxLength={120}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="What becomes possible because of this project?"
            />
          </label>
          <label>
            Card description
            <textarea
              required
              maxLength={1200}
              rows={3}
              value={draft.description}
              onChange={(e) =>
                setDraft({ ...draft, description: e.target.value })
              }
              placeholder="What it does, and who it helps. Aim for two sentences."
            />
          </label>
          <label>
            Technologies <span>Comma separated · up to 8</span>
            <input
              value={tags}
              maxLength={327}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Python, FastAPI, LiveKit"
            />
          </label>
          <div className="field-pair">
            <label>
              Repository URL <span>Optional</span>
              <input
                type="url"
                maxLength={500}
                placeholder="https://github.com/…"
                value={draft.repoUrl || ""}
                onChange={(e) =>
                  setDraft({ ...draft, repoUrl: e.target.value })
                }
              />
            </label>
            <label>
              Live demo URL <span>Optional</span>
              <input
                type="url"
                maxLength={500}
                placeholder="https://…"
                value={draft.demoUrl || ""}
                onChange={(e) =>
                  setDraft({ ...draft, demoUrl: e.target.value })
                }
              />
            </label>
          </div>
          <div className="story-heading">
            <h3>Tell the engineering story</h3>
            <p>
              Specific decisions are more convincing than a long list of tools.
            </p>
          </div>
          {(
            [
              ["challenge", "The problem", "What was difficult or missing?"],
              [
                "contribution",
                "Your contribution",
                "What did you personally build or change?",
              ],
              [
                "tradeoff",
                "Engineering decision",
                "What did you choose, and what did it cost?",
              ],
              [
                "outcome",
                "Result & current status",
                "What works today? What remains? Use measured results only.",
              ],
            ] as const
          ).map(([key, title, hint]) => (
            <label key={key}>
              {title}
              <textarea
                required
                rows={3}
                maxLength={1200}
                placeholder={hint}
                value={draft[key]}
                onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
              />
            </label>
          ))}
        </div>
        <aside
          className={`studio-preview ${previewOpen ? "preview-open" : ""}`}
        >
          <p className="eyebrow">LIVE CARD PREVIEW</p>
          <Card
            project={{
              ...draft,
              tags: tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
            }}
            index={
              selected
                ? Math.max(
                    0,
                    projects.findIndex((p) => p.id === selected),
                  )
                : projects.length
            }
            preview
          />
          <div className="preview-tip">
            <FiEdit2 />
            <p>
              Lead with a clear name. Show your responsibility. Put the
              technical depth in the case study.
            </p>
          </div>
        </aside>
        <div className="studio-save">
          <button className="studio-button accent" type="submit">
            {selected ? "Save changes" : "Add project"}
            <FiArrowRight />
          </button>
          {selected && (
            <button
              className="studio-button"
              type="button"
              onClick={() => {
                setUndo(projects);
                const saved = onSave(projects.filter((p) => p.id !== selected));
                select("");
                setNotice(
                  saved
                    ? "Project removed. You can undo this below."
                    : "Removed for this session only. Storage is unavailable; export a backup.",
                );
              }}
            >
              Remove project
            </button>
          )}
          <p>{notice}</p>
          {undo && (
            <button
              type="button"
              className="studio-button"
              onClick={() => {
                const saved = onSave(undo);
                setUndo(null);
                select("");
                setNotice(
                  saved
                    ? "Previous collection restored."
                    : "Restored for this session only. Export a backup.",
                );
              }}
            >
              Undo last removal / import
            </button>
          )}
        </div>
      </form>
      <div className="studio-reset">
        <p>
          Need the original collection back? Restore the eight researched
          projects. You can undo this until you close the studio.
        </p>
        <button
          className="studio-button"
          onClick={() => {
            setUndo(projects);
            const saved = onSave(starterProjects);
            select("");
            setNotice(
              saved
                ? "Starter collection restored. Undo is available above."
                : "Restored for this session only. Export a backup.",
            );
          }}
        >
          Restore starter collection
        </button>
      </div>
    </Modal>
  );
}

// Original implementation inspired by 21st.dev's Collapsing Cards Accordion.
// Click pins the disclosure; hover never hides information or steals focus.
function ProjectShelf({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (project: Project) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const scrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    shelf.current?.closest(".motion-paused")
      ? "auto"
      : "smooth";
  useLayoutEffect(() => {
    const container = shelf.current;
    const card = container?.querySelector<HTMLElement>(".is-expanded");
    if (container && card && scrollBehavior() === "auto")
      container.scrollTo({ left: card.offsetLeft - 3, behavior: "auto" });
  }, [selected]);
  return (
    <div className="project-shelf-wrap">
      <div className="shelf-caption">
        <span>
          THE BUILD ARCHIVE <span aria-hidden="true">/</span> SELECT A SPINE
        </span>
        <div className="shelf-controls">
          <button
            aria-label="Scroll projects left"
            onClick={() =>
              shelf.current?.scrollBy({
                left: -360,
                behavior: scrollBehavior(),
              })
            }
          >
            <FiArrowRight style={{ transform: "rotate(180deg)" }} />
          </button>
          <button
            aria-label="Scroll projects right"
            onClick={() =>
              shelf.current?.scrollBy({ left: 360, behavior: scrollBehavior() })
            }
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div
        className="project-shelf"
        ref={shelf}
        role="region"
        aria-label="Project shelf"
        tabIndex={0}
      >
        {projects.map((p, index) => {
          const expanded = selected === p.id;
          return (
            <article
              key={p.id}
              id={`project-${p.id}`}
              className={`shelf-project ${expanded ? "is-expanded" : ""}`}
              onTransitionEnd={(event) => {
                if (
                  expanded &&
                  event.target === event.currentTarget &&
                  event.propertyName === "flex-basis"
                ) {
                  const container = shelf.current;
                  if (container)
                    container.scrollTo({
                      left: event.currentTarget.offsetLeft - 3,
                      behavior: scrollBehavior(),
                    });
                }
              }}
            >
              <button
                className="shelf-spine"
                aria-expanded={expanded}
                aria-controls={`shelf-detail-${p.id}`}
                aria-label={`${expanded ? "Collapse" : "Reveal"} ${p.name}`}
                onClick={() => setSelected(expanded ? null : p.id)}
              >
                <span className="shelf-number">
                  {String(index + 1).padStart(2, "0")}
                  <ProjectIcon category={p.category} />
                </span>
                <h3>{p.name}</h3>
                <span className="shelf-open-icon" aria-hidden="true">
                  {expanded ? <FiX /> : <FiArrowUpRight />}
                </span>
              </button>
              <div
                id={`shelf-detail-${p.id}`}
                className="shelf-detail"
                hidden={!expanded}
              >
                {expanded && (
                  <>
                    <ProjectPreview id={p.id} onOpen={() => onOpen(p)} />
                    <div className="shelf-summary">
                      <p className="shelf-category">
                        {p.category} · {p.status}
                      </p>
                      <p className="shelf-description">{p.description}</p>
                      <button
                        className="case-link"
                        onClick={() => onOpen(p)}
                        aria-label={`Explore ${p.name}`}
                      >
                        <span>Full case study</span>
                        <FiArrowUpRight />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="shelf-hint">
        A shelf of things I've built. Tap a name to take a closer look.{" "}
        <span>Scroll to browse →</span>
      </p>
    </div>
  );
}

export default function ProjectGallery({
  projects,
  onSave,
  warning,
  navigationToken,
}: {
  projects: Project[];
  onSave: (p: Project[]) => boolean;
  warning: string;
  navigationToken: number;
}) {
  const [category, setCategory] = useState("All work");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Project | null>(null);
  const [editor, setEditor] = useState(false);
  useLayoutEffect(() => {
    setCategory("All work");
    setQuery("");
  }, [navigationToken]);
  const editorialOrder = [
    "voice",
    "stocks",
    "translation",
    "ev",
    "realtime",
    "hyped",
    "retrieval",
    "heyo",
  ];
  const ordered = [...projects].sort((a, b) => {
    const rank = (id: string) =>
      editorialOrder.includes(id)
        ? editorialOrder.indexOf(id)
        : editorialOrder.length;
    return rank(a.id) - rank(b.id);
  });
  const shown = ordered.filter(
    (p) =>
      (category === "All work" || p.category === category) &&
      `${p.name} ${p.description} ${p.tags.join(" ")} ${p.role}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <section
      className="section shell work-section"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow">THE PROJECT COLLECTION</p>
          <h2 id="work-title">
            Ideas are interesting.
            <br />
            <span>What ships matters.</span>
          </h2>
        </div>
        <p>
          Voice is my focus. Building is the thread.
          <br />
          Explore the systems, the decisions,
          <br />
          and the part I played.
        </p>
      </div>
      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {["All work", ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
              <span>
                {c === "All work"
                  ? projects.length
                  : projects.filter((p) => p.category === c).length}
              </span>
            </button>
          ))}
        </div>
        <label className="work-search">
          <FiSearch />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, tool, or skill"
          />
        </label>
      </div>
      <div className="collection-meta">
        <p role="status">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
          {query ? ` matching “${query}”` : " to explore"}
        </p>
        <span>Names first. The story is one click away.</span>
      </div>
      {!!shown.length && (
        <ProjectShelf
          key={`${category}:${query}:${navigationToken}`}
          projects={shown}
          onOpen={setActive}
        />
      )}
      {!shown.length && (
        <div className="work-empty">
          <FiSearch />
          <h3>No projects in this view.</h3>
          <p>Try another technology or explore the full collection.</p>
          <button
            className="studio-button"
            onClick={() => {
              setQuery("");
              setCategory("All work");
            }}
          >
            Show all projects
          </button>
        </div>
      )}
      <div className="studio-entry">
        <div>
          <FiPlus />
          <div>
            <strong>The collection keeps growing.</strong>
            <p>A small workspace for adding the next thing I build.</p>
          </div>
        </div>
        <button className="studio-button" onClick={() => setEditor(true)}>
          Open project studio <FiArrowUpRight />
        </button>
      </div>
      {warning && (
        <p className="storage-note" role="status">
          {warning}
        </p>
      )}
      {active && <CaseStudy project={active} onClose={() => setActive(null)} />}
      {editor && (
        <Editor
          projects={projects}
          onSave={onSave}
          onClose={() => setEditor(false)}
        />
      )}
    </section>
  );
}
