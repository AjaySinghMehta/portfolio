import { useRef, useState, type CSSProperties } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import ProjectPreview from "./ProjectPreview";
import type { Project } from "./project-model";
import "./project-deck.css";

// Original CSS implementation of the fanned-card direction reviewed on 21st.dev.
// Native scrolling provides touch swiping; no drag or animation runtime is needed.
export default function ProjectDeck({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (project: Project) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  function move(direction: number) {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const next = Math.max(0, Math.min(cards.length - 1, position + direction));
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
          <span aria-live="polite">
            {String(position + 1).padStart(2, "0")}{" "}
            <span>/ {String(projects.length).padStart(2, "0")}</span>
          </span>
          <button
            aria-label="Previous project"
            disabled={position === 0}
            onClick={() => move(-1)}
          >
            <FiArrowLeft />
          </button>
          <button
            aria-label="Next project"
            disabled={position === projects.length - 1}
            onClick={() => move(1)}
          >
            <FiArrowRight />
          </button>
        </div>
      </div>
      <div
        className="deck-track"
        ref={track}
        role="region"
        aria-label="Stacked project cards"
        tabIndex={0}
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
          setPosition(nearest);
        }}
      >
        {projects.map((p, index) => (
          <article
            id={`project-${p.id}`}
            key={p.id}
            className={`deck-card deck-${p.id}`}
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
        ))}
      </div>
      <div className="deck-footer">
        <span>Voice systems first. The rest of the workshop follows.</span>
        <span>
          Swipe or use the arrows <FiArrowRight aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
