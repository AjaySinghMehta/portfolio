import { useState } from "react";
import { FiArrowRight, FiCode, FiLayers, FiMaximize2 } from "react-icons/fi";
import VoiceDemo from "./VoiceDemo";

export const previewImages: Record<
  string,
  { src: string; label: string; alt: string }
> = {
  translation: {
    src: "/previews/connect-public.jpg",
    label: "Public product page · Anuvadini Connect",
    alt: "Anuvadini Connect's public website showing its multilingual video meeting product",
  },
  hyped: {
    src: "/previews/hyped-public.jpg",
    label: "Public product page · Hyped Samvadini",
    alt: "Hyped Samvadini's public website with its Android messenger screens",
  },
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
  callconnect: {
    title: "Your voice. Their language.",
    steps: ["Android call", "LLM translation", "Listener audio"],
    caption: "Architecture overview · Kotlin / LiveKit / Azure STT & TTS",
  },
  callgw: {
    title: "From gateway to conversation.",
    steps: ["Go gateway", "Private routing", "Speech worker"],
    caption: "Deployment overview · Azure VMs / authenticated services",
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
      ) : id === "llm" ? (
        <div className="deployment-preview">
          <span className="deployment-kicker">
            MODEL SERVING / DEPLOYMENT NOTES
          </span>
          <strong>
            Qwen3<span>Hosted for real conversations.</span>
          </strong>
          <dl>
            <div>
              <dt>Inference</dt>
              <dd>vLLM</dd>
            </div>
            <div>
              <dt>Model config</dt>
              <dd>14B · AWQ</dd>
            </div>
            <div>
              <dt>Consumer</dt>
              <dd>Live IVR runtime</dd>
            </div>
          </dl>
          <span className="deployment-foot">
            Self-hosted model → conversational workflow
          </span>
        </div>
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
          (id === "llm"
            ? "Deployment overview · based on IVR configuration"
            : undefined) ||
          flow?.caption ||
          (id === "realtime"
            ? "From the local backend · line wrapping adjusted"
            : "Project story · add your evidence in the case study")}
      </p>
    </div>
  );
}

export function HeroShowcase() {
  const [view, setView] = useState("translation");
  const highlights = [
    {
      id: "translation",
      label: "Connect",
      title: "Different languages. One live conversation.",
      note: "My work: realtime translation and participant-aware audio routing.",
    },
    {
      id: "voice",
      label: "Voice IVR",
      title: "A voice interface, backed by a hosted LLM.",
      note: "My work: streaming STT–LLM–TTS, barge-in, and workflow integration.",
    },
    {
      id: "llm",
      label: "Hosted LLM",
      title: "The inference behind the IVR.",
      note: "My work: model hosting and integration into the live IVR runtime.",
    },
    {
      id: "hyped",
      label: "Hyped",
      title: "Calls that keep up with you.",
      note: "My work: Android calling, floating PiP windows, and realtime translation.",
    },
  ];
  const current = highlights.find((item) => item.id === view)!;
  return (
    <div className="hero-showcase voice-work-showcase">
      <div className="showcase-heading">
        <span className="live-dot" />
        <span>VOICE SYSTEMS / IN THE REAL WORLD</span>
      </div>
      <div
        className="showcase-tabs"
        role="group"
        aria-label="Explore voice projects"
      >
        {highlights.map((item) => (
          <button
            key={item.id}
            aria-pressed={view === item.id}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="hero-proof" key={view}>
        {view === "voice" ? <VoiceDemo /> : <ProjectPreview id={view} />}
      </div>
      <div className="hero-proof-note">
        <strong>{current.title}</strong>
        <p>{current.note}</p>
      </div>
    </div>
  );
}
