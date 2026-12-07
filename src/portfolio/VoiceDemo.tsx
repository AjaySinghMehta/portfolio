import { useState } from "react";
import { FiHeadphones, FiCpu } from "react-icons/fi";

export default function VoiceDemo() {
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
