import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiPause,
  FiPlay,
} from "react-icons/fi";
import ProjectPreview from "./ProjectPreview";
import type { Project } from "./project-model";
import "./project-deck.css";

// Original CSS implementation of the fanned-card direction reviewed on 21st.dev.
// Native scrolling provides touch swiping; no drag or animation runtime is needed.
export default function ProjectDeck({
  projects,
  onOpen,
  suspended = false,
}: {
  projects: Project[];
  onOpen: (project: Project) => void;
  suspended?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const shift = useRef(0);
  const resumeAt = useRef(0);
  const touching = useRef(false);
  const [first, setFirst] = useState(0);
  const [paused, setPaused] = useState(false);
  const [position, setPosition] = useState(0);
  const ordered = [...projects.slice(first), ...projects.slice(0, first)];

  // Recycle one offscreen card, preserving every visible card's screen position.
  // A single set of real cards avoids duplicate IDs and duplicate tab stops.
  useLayoutEffect(() => {
    if (track.current && shift.current) {
      track.current.scrollLeft += shift.current;
      shift.current = 0;
    }
  }, [first]);

  useEffect(() => {
    const el = track.current;
    if (!el || paused || suspended || projects.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let fraction = 0;
    let visible = false;
    function tick(now: number) {
      const elapsed = previous ? Math.min(now - previous, 50) : 0;
      previous = now;
      if (
        el &&
        !document.hidden &&
        !reduced.matches &&
        !el.closest(".motion-paused") &&
        !touching.current &&
        now >= resumeAt.current &&
        !el.querySelector(":focus-visible") &&
        !el.matches(":focus-visible")
      ) {
        const cards = el.children;
        const step =
          (cards[1] as HTMLElement).offsetLeft -
          (cards[0] as HTMLElement).offsetLeft;
        // Small filtered collections stay still when recycling would be visible.
        if (el.scrollWidth - el.clientWidth > step) {
          if (el.scrollLeft <= 1) {
            shift.current = step;
            setFirst(
              (value) => (value + projects.length - 1) % projects.length,
            );
            return;
          }
          fraction += elapsed * 0.03;
          const pixels = Math.floor(fraction);
          fraction -= pixels;
          if (pixels) el.scrollLeft -= pixels;
        }
      }
      if (visible) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [first, paused, suspended, projects.length]);

  useEffect(() => {
    function release() {
      if (touching.current) {
        touching.current = false;
        resumeAt.current = performance.now() + 1600;
      }
    }
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
    };
  }, []);

  function move(direction: number) {
    const el = track.current;
    if (!el) return;
    resumeAt.current = performance.now() + 1600;
    const cards = Array.from(el.children) as HTMLElement[];
    const current = (position - first + projects.length) % projects.length;
    const next = Math.max(0, Math.min(cards.length - 1, current + direction));
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.closest(".motion-paused");
    el.scrollTo({
      left: cards[next].offsetLeft - 24,
      behavior: reduced ? "auto" : "smooth",
    });
  }
  return (
    <div className="project-deck">
      <div className="deck-heading">
        <div>
          <span className="deck-label">THE PROJECT DECK</span>
          <p>Pick a card. Go inside the build.</p>
        </div>
        <div className="deck-controls">
          <span>
            {String(position + 1).padStart(2, "0")}{" "}
            <span>/ {String(projects.length).padStart(2, "0")}</span>
          </span>
          <button
            className="deck-play"
            aria-label={paused ? "Play project drift" : "Pause project drift"}
            aria-pressed={!paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <FiPlay /> : <FiPause />}
          </button>
          <button
            aria-label="Previous project"
            disabled={position === first}
            onClick={() => move(-1)}
          >
            <FiArrowLeft />
          </button>
          <button
            aria-label="Next project"
            disabled={
              position === (first + projects.length - 1) % projects.length
            }
            onClick={() => move(1)}
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div
        className={`deck-track ${paused ? "" : "deck-drifting"}`}
        ref={track}
        role="region"
        aria-label="Stacked project cards"
        tabIndex={0}
        onPointerDown={() => {
          touching.current = true;
        }}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY))
            resumeAt.current = performance.now() + 1600;
        }}
        onKeyDown={(e) => {
          if (
            e.target === e.currentTarget &&
            ["ArrowLeft", "ArrowRight"].includes(e.key)
          ) {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onScroll={() => {
          const el = track.current;
          if (!el) return;
          const cards = Array.from(el.children) as HTMLElement[];
          let nearest = 0;
          let distance = Infinity;
          cards.forEach((card, i) => {
            const d = Math.abs(card.offsetLeft - 24 - el.scrollLeft);
            if (d < distance) {
              distance = d;
              nearest = i;
            }
          });
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 3)
            nearest = cards.length - 1;
          setPosition((first + nearest) % projects.length);
        }}
      >
        {ordered.map((p, order) => {
          const index = (first + order) % projects.length;
          return (
            <article
              id={`project-${p.id}`}
              key={p.id}
              className={`deck-card deck-${p.id} ${index % 2 ? "deck-card-alternate" : ""}`}
              style={
                {
                  "--card-tilt": `${[-3, 2, -2, 3][index % 4]}deg`,
                  "--card-drop": `${index % 2 ? 16 : 0}px`,
                } as CSSProperties
              }
            >
              <div className="deck-card-top">
                <span>
                  {String(index + 1).padStart(2, "0")} / {p.category}
                </span>
                <span>{p.status}</span>
              </div>
              <ProjectPreview id={p.id} onOpen={() => onOpen(p)} />
              <button
                className="deck-card-story"
                onClick={() => onOpen(p)}
                aria-label={`Explore ${p.name}`}
              >
                <span className="deck-card-role">{p.role || p.category}</span>
                <h3>{p.name}</h3>
                <span className="deck-card-foot">
                  <span>{p.tags.slice(0, 3).join(" · ")}</span>
                  <span className="deck-open">
                    <FiArrowUpRight />
                  </span>
                </span>
              </button>
            </article>
          );
        })}
      </div>
      <div className="deck-footer">
        <span>Voice systems first. The rest of the workshop follows.</span>
        <span>
          {paused
            ? "Swipe or use the arrows"
            : "Always exploring. Pick a card."}{" "}
          <FiArrowRight aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
