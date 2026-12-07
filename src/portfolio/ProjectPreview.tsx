import { useState } from "react";
import { FiArrowRight, FiCode, FiLayers, FiMaximize2 } from "react-icons/fi";

export const previewImages: Record<
  string,
  { src: string; label: string; alt: string }
> = {
  stocks: {
    src: "/previews/stocks-history.png",
    label: "Chart from the project’s saved AAPL data",
    alt: "Historical AAPL closing prices from the stock analytics project's CSV",
  },
  ev: {
    src: "/previews/ev-adoption.png",
    label: "Original output · EV analysis notebook",
    alt: "Original notebook bar chart of EV registrations by model year",
  },
  heyo: {
    src: "/previews/heyo-source.jpg",
    label: "Local source render · foundation screen",
    alt: "Heyo's existing foundation page rendered from the project's source and styles",
  },
};
const flows: Record<
  string,
  { title: string; steps: string[]; caption: string }
> = {
  voice: {
    title: "A voice. A useful next step.",
    steps: ["Speech", "Intent", "Validated action"],
    caption: "Architecture walkthrough · STT → LLM → TTS",
  },
  translation: {
    title: "One conversation. Two languages.",
    steps: ["Speaker track", "Translate", "Listener track"],
    caption: "Routing diagram · participant-aware audio",
  },
  retrieval: {
    title: "Context before confidence.",
    steps: ["Knowledge", "Retrieve", "Ground response"],
    caption: "Architecture sketch · work in progress",
  },
  hyped: {
    title: "The call stays with you.",
    steps: ["Incoming call", "In-app", "Picture-in-Picture"],
    caption: "Contribution map · Android call lifecycle",
  },
};
export default function ProjectPreview({
  id,
  onOpen,
}: {
  id: string;
  onOpen?: () => void;
}) {
  const [geography, setGeography] = useState(false);
  const shot =
    id === "ev" && geography
      ? {
          src: "/previews/ev-geography.png",
          label: "Original output · registrations by city and county",
          alt: "Original notebook chart of top cities in the top counties by EV registrations",
        }
      : previewImages[id];
  const flow = flows[id];
  return (
    <div className={`project-media media-${id}`}>
      <div className="media-chrome">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>
          {shot
            ? "PROJECT FILES / PREVIEW"
            : id === "realtime"
              ? "CALL_SESSION.PY / SOURCE EXCERPT"
              : "SYSTEM NOTES / ENGINEERING"}
        </span>
        <FiLayers aria-hidden="true" />
      </div>
      {shot ? (
        <button
          className="media-image-button"
          onClick={onOpen}
          disabled={!onOpen}
          aria-label={`Open ${id} project preview`}
        >
          <img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            width="1280"
            height="720"
          />
          <span className="preview-expand">
            <FiMaximize2 /> View project
          </span>
        </button>
      ) : id === "realtime" ? (
        <div className="source-preview">
          <div>
            <FiCode />
            <span>Listen. Stream. Interrupt.</span>
          </div>
          <pre>
            <code>{`elif isinstance(event, SpeechStartedEvent):\n    clear_msg = (\n        self.telephony.build_clear_message()\n    )\n    await self.ws.send_json(clear_msg)`}</code>
          </pre>
          <span className="source-file">services/session/call_session.py</span>
        </div>
      ) : (
        <div className="flow-preview">
          <span className="flow-marker">
            {id === "translation"
              ? "नमस्ते / Hello"
              : id === "retrieval"
                ? "QUESTION → EVIDENCE"
                : id === "hyped"
                  ? "CONNECTED / IN EVERY STATE"
                  : "CONVERSATION ENGINE"}
          </span>
          <strong>{flow?.title || "An idea, made real."}</strong>
          <div className="flow-nodes">
            {(flow?.steps || ["Problem", "Build", "Learn"]).map((s, i) => (
              <span key={s}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                {s}
                {i < 2 && <FiArrowRight aria-hidden="true" />}
              </span>
            ))}
          </div>
        </div>
      )}
      {id === "ev" && (
        <div
          className="preview-switch"
          role="group"
          aria-label="EV notebook outputs"
        >
          <button aria-pressed={!geography} onClick={() => setGeography(false)}>
            Adoption over time
          </button>
          <button aria-pressed={geography} onClick={() => setGeography(true)}>
            Geography
          </button>
        </div>
      )}
      <p className="media-caption">
        {shot?.label ||
          flow?.caption ||
          (id === "realtime"
            ? "From the local backend · line wrapping adjusted"
            : "Project story · add your evidence in the case study")}
      </p>
    </div>
  );
}

export function HeroShowcase() {
  const [view, setView] = useState("stocks");
  return (
    <div className="hero-showcase">
      <div className="showcase-heading">
        <span className="live-dot" />
        <span>THE BUILD DESK</span>
        <span>Ajay / selected artifacts</span>
      </div>
      <div
        className="showcase-tabs"
        role="group"
        aria-label="Explore project previews"
      >
        {[
          ["stocks", "Data"],
          ["ev", "Analysis"],
          ["heyo", "Product"],
        ].map(([id, label]) => (
          <button
            key={id}
            aria-pressed={view === id}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={`showcase-screen showcase-${view}`} key={view}>
        <img
          src={previewImages[view].src}
          alt={previewImages[view].alt}
          width="1280"
          height="720"
        />
        <div>
          <span>
            {view === "stocks"
              ? "01 / STOCK ANALYTICS"
              : view === "ev"
                ? "02 / EV ADOPTION"
                : "03 / HEYO"}
          </span>
          <strong>
            {view === "stocks"
              ? "Give data a point of view."
              : view === "ev"
                ? "Find the pattern. Question the projection."
                : "Build the foundations. Then the experience."}
          </strong>
        </div>
      </div>
      <p className="showcase-source">{previewImages[view].label}</p>
    </div>
  );
}
