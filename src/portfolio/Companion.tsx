import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  getPortfolioReply,
  createContactDraft,
  suggestedQuestions,
  type ChatMessage,
} from "./chat";
import "./companion.css";
import type { Project } from "./project-model";
import { HeroShowcase } from "./ProjectPreview";

function Mascot() {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className="pip-svg"
    >
      <ellipse
        className="pip-shadow"
        cx="140"
        cy="252"
        rx="64"
        ry="10"
        fill="currentColor"
        opacity=".12"
      />
      <g className="pip-body">
        <path
          className="pip-arm left"
          d="M65 145Q29 138 35 177"
          stroke="var(--accent)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          className="pip-arm right"
          d="M215 143Q249 126 244 101"
          stroke="var(--accent)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M111 214L105 236M168 214L177 236"
          stroke="var(--accent)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <rect
          x="64"
          y="69"
          width="152"
          height="150"
          rx="56"
          fill="var(--accent)"
        />
        <path
          d="M140 69V48"
          stroke="var(--accent)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle
          className="pip-antenna"
          cx="140"
          cy="38"
          r="12"
          fill="var(--accent)"
        />
        <circle cx="136" cy="34" r="3" fill="var(--on-accent)" opacity=".7" />
        <path
          d="M83 102Q90 82 110 82"
          stroke="var(--on-accent)"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".4"
        />
        <rect x="80" y="106" width="120" height="73" rx="30" fill="var(--bg)" />
        <g className="pip-eyes">
          <ellipse cx="116" cy="138" rx="10" ry="13" fill="var(--accent)" />
          <ellipse cx="165" cy="138" rx="10" ry="13" fill="var(--accent)" />
          <circle cx="119" cy="134" r="3" fill="var(--bg)" />
          <circle cx="168" cy="134" r="3" fill="var(--bg)" />
        </g>
        <path
          d="M132 157Q140 164 148 157"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect
          x="124"
          y="190"
          width="32"
          height="6"
          rx="3"
          fill="var(--on-accent)"
          opacity=".65"
        />
      </g>
    </svg>
  );
}

export default function Companion({
  docked,
  onDock,
  motion,
  onProjectNavigate,
  catalog,
}: {
  docked: boolean;
  onDock: (value: boolean) => void;
  motion: boolean;
  onProjectNavigate: () => void;
  catalog: Project[];
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [contact, setContact] = useState(false);
  const [error, setError] = useState("");
  const [contactDraft, setContactDraft] = useState({
    name: "",
    email: "",
    message: "",
  });
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const from = useRef<DOMRect | null>(null);
  const request = useRef<AbortController | null>(null);
  const id = useRef(0);
  const pending = useRef(false);
  const reduced = () =>
    !motion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    let frame = 0;
    const hero = document.querySelector(".hero");
    if (!hero) return;
    function update() {
      frame = 0;
      const bottom = hero!.getBoundingClientRect().bottom;
      const boundary = Math.min(window.innerHeight * 0.3, 220);
      const next =
        open || (docked ? bottom <= boundary + 90 : bottom <= boundary);
      if (next !== docked) {
        from.current = launcher.current?.getBoundingClientRect() ?? null;
        onDock(next);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [docked, open, onDock]);

  useEffect(() => {
    if (!motion) return;
    function follow(event: PointerEvent) {
      if (
        !launcher.current ||
        event.pointerType === "touch" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const rect = launcher.current.getBoundingClientRect();
      launcher.current.style.setProperty(
        "--look-x",
        `${Math.max(-7, Math.min(7, (event.clientX - rect.x - rect.width / 2) / 35))}px`,
      );
      launcher.current.style.setProperty(
        "--look-y",
        `${Math.max(-5, Math.min(5, (event.clientY - rect.y - rect.height / 2) / 45))}px`,
      );
    }
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [motion]);
  useLayoutEffect(() => {
    if (from.current && launcher.current) {
      const to = launcher.current.getBoundingClientRect(),
        previous = from.current;
      from.current = null;
      if (!reduced()) {
        const flight = launcher.current.animate(
          [
            {
              transform: `translate(${previous.x - to.x}px,${previous.y - to.y}px) scale(${previous.width / to.width})`,
              offset: 0,
            },
            {
              transform: `translate(${(previous.x - to.x) * 0.4}px,${(previous.y - to.y) * 0.4 - 90}px) scale(1.6) rotate(-12deg)`,
              offset: 0.55,
            },
            { transform: "translate(0,0) scale(1) rotate(0deg)", offset: 1 },
          ],
          { duration: 700, easing: "cubic-bezier(.22,.7,.22,1)" },
        );
        return () => flight.cancel();
      }
    }
  }, [docked]);
  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true });
  }, [open, contact]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy, open]);
  function toggle() {
    if (!docked) {
      from.current = launcher.current?.getBoundingClientRect() ?? null;
      onDock(true);
      setOpen(true);
    } else setOpen((value) => !value);
  }
  function close() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }
  async function send(text: string) {
    const value = text.trim();
    if (!value || pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    setDraft("");
    setContact(false);
    const next = [
      ...messages,
      { id: ++id.current, role: "user" as const, text: value.slice(0, 1000) },
    ];
    setMessages(next);
    const controller = new AbortController();
    request.current = controller;
    try {
      const reply = await getPortfolioReply(next, controller.signal, catalog);
      if (!controller.signal.aborted)
        setMessages([
          ...next,
          { id: ++id.current, role: "assistant", ...reply },
        ]);
    } catch {
      if (!controller.signal.aborted) {
        setError(
          "Could not prepare an answer. Your question is back in the composer—try again.",
        );
        setDraft(value);
      }
    } finally {
      pending.current = false;
      setBusy(false);
      input.current?.focus({ preventScroll: true });
    }
  }
  function email(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    window.location.href = createContactDraft(
      String(data.get("name")),
      String(data.get("email")),
      String(data.get("message")),
    );
    setError(
      "Email draft requested. Nothing has been sent here. Review and send it in your email app.",
    );
  }
  return (
    <div className={`companion-stage ${docked ? "is-docked" : ""}`}>
      <HeroShowcase />
      {!docked && (
        <div className="pip-invitation">
          <span>Meet Pip, your guide.</span>
          <small>Click to ask about my work ↘</small>
        </div>
      )}
      <button
        ref={launcher}
        className={`pip-launcher ${docked ? "pip-docked" : ""}`}
        onClick={toggle}
        aria-label={
          open ? "Minimize portfolio chat" : "Chat with Pip about Ajay"
        }
        aria-expanded={open}
        aria-controls="portfolio-chat"
      >
        <Mascot />
        {docked && <span className="launcher-hint">{open ? "−" : "Chat"}</span>}
      </button>
      <div className="companion-footnote">
        {docked
          ? "Pip is exploring with you. Find him in the corner."
          : "A little curiosity goes a long way."}
      </div>
      {open && (
        <section
          id="portfolio-chat"
          className="chat-window"
          role="dialog"
          aria-label="Pip portfolio assistant"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              close();
            }
          }}
        >
          <header className="chat-header">
            <span className="chat-avatar">
              <Mascot />
            </span>
            <div>
              <strong>
                Pip <span>AJAY’S COMPANION</span>
              </strong>
              <small>Profile guide · frontend preview</small>
            </div>
            <button onClick={close} aria-label="Close chat">
              ×
            </button>
          </header>
          <div className="chat-mode">
            <span>LOCAL PREVIEW</span> Answers from portfolio content. LLM
            coming later.
          </div>
          <div
            className="chat-log"
            ref={log}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Conversation"
          >
            <div className="chat-welcome">
              <span>Hey there. I’m Pip.</span>
              <h3>
                What would you like
                <br />
                to know about Ajay?
              </h3>
              <p>
                His work, his toolkit, or what he’s building next. Pick a
                question or type your own.
              </p>
            </div>
            {messages.length === 0 && (
              <div className="chat-suggestions">
                {suggestedQuestions.map((q) => (
                  <button key={q} onClick={() => void send(q)}>
                    {q}
                    <span>↗</span>
                  </button>
                ))}
              </div>
            )}
            {messages.map((message) => (
              <div key={message.id} className={`chat-message ${message.role}`}>
                <span className="message-author">
                  {message.role === "user" ? "YOU" : "PIP"}
                </span>
                <p>{message.text}</p>
                {message.sources && (
                  <div className="chat-sources">
                    {message.sources.map((source) => (
                      <a
                        key={source.href}
                        href={source.href}
                        target={
                          source.href.startsWith("https:")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          source.href.startsWith("https:")
                            ? "noreferrer"
                            : undefined
                        }
                        onClick={(event) => {
                          if (source.href.startsWith("#")) {
                            event.preventDefault();
                            if (source.href.startsWith("#project-"))
                              onProjectNavigate();
                            close();
                            requestAnimationFrame(() =>
                              document
                                .querySelector(source.href)
                                ?.scrollIntoView({
                                  behavior: reduced() ? "instant" : "smooth",
                                }),
                            );
                          }
                        }}
                      >
                        ↗ {source.label}
                      </a>
                    ))}
                  </div>
                )}
                {message.action === "contact" && (
                  <button
                    className="message-action"
                    onClick={() => setContact(true)}
                  >
                    Prepare a message
                  </button>
                )}
              </div>
            ))}
            {busy && <p className="chat-busy">Preparing a profile answer…</p>}
          </div>
          {contact ? (
            <form className="chat-contact" onSubmit={email}>
              <div>
                <strong>A note for Ajay</strong>
                <button
                  type="button"
                  onClick={() => setContact(false)}
                  aria-label="Cancel message draft"
                >
                  ×
                </button>
              </div>
              <label>
                Your name
                <input
                  name="name"
                  value={contactDraft.name}
                  onChange={(e) =>
                    setContactDraft({ ...contactDraft, name: e.target.value })
                  }
                  autoFocus
                  required
                  maxLength={80}
                  autoComplete="name"
                />
              </label>
              <label>
                Your email
                <input
                  name="email"
                  value={contactDraft.email}
                  onChange={(e) =>
                    setContactDraft({ ...contactDraft, email: e.target.value })
                  }
                  required
                  type="email"
                  maxLength={160}
                  autoComplete="email"
                />
              </label>
              <label>
                Your message
                <textarea
                  name="message"
                  value={contactDraft.message}
                  onChange={(e) =>
                    setContactDraft({
                      ...contactDraft,
                      message: e.target.value,
                    })
                  }
                  required
                  maxLength={2000}
                  rows={3}
                />
              </label>
              <button className="message-action" type="submit">
                Open email draft ↗
              </button>
              <small>
                Opens your email app. You review and send. Nothing is stored or
                sent by this site.
              </small>
            </form>
          ) : (
            <form
              className="chat-composer"
              onSubmit={(event) => {
                event.preventDefault();
                void send(draft);
              }}
            >
              <label className="sr-only" htmlFor="chat-question">
                Ask about Ajay
              </label>
              <textarea
                ref={input}
                id="chat-question"
                placeholder="Ask about Ajay…"
                maxLength={1000}
                rows={2}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    void send(draft);
                  }
                }}
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={!draft.trim() || busy}
              >
                ↑
              </button>
            </form>
          )}
          {error && (
            <p className="chat-feedback" role="status">
              {error}
            </p>
          )}
          <footer className="chat-footer">
            <button
              onClick={() => {
                request.current?.abort();
                setMessages([]);
                setContactDraft({ name: "", email: "", message: "" });
                setContact(false);
                setError("");
                setDraft("");
              }}
            >
              Clear chat
            </button>
            <button
              onClick={() => {
                setOpen(false);
                requestAnimationFrame(() => {
                  document.querySelector(".hero")?.scrollIntoView({
                    behavior: reduced() ? "instant" : "smooth",
                  });
                  launcher.current?.focus({ preventScroll: true });
                });
              }}
            >
              Return Pip to hero
            </button>
            <span>No messages saved</span>
          </footer>
        </section>
      )}
    </div>
  );
}
