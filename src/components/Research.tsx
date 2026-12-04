import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { smoother } from "./Navbar";
import ResearchPublicationCard from "./ResearchPublicationCard";
import { researchPapers as papers } from "./researchPapers";
import "./styles/Research.css";

export default function Research() {
  const [reading, setReading] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (reading === null) return;
    const focused = document.activeElement as HTMLElement | null;
    const wasPaused = smoother?.paused();
    smoother?.paused(true);
    dialog.current?.showModal();
    return () => {
      dialog.current?.close();
      if (!wasPaused) smoother?.paused(false);
      focused?.focus({ preventScroll: true });
    };
  }, [reading]);
  return <section id="research" className="research-section" aria-labelledby="research-heading">
    <div className="research-inner section-container">
      <header className="research-heading">
        <div><p className="research-kicker">PAPERS &amp; EXPERIMENTS</p><h2 id="research-heading">Selected <span>Research</span></h2></div>
        <p>Selected work in multilingual AI,<br />model adaptation and evaluation.</p>
      </header>
      <div className="research-publications" aria-label="Research publications">
        {papers.map((paper, index) => <ResearchPublicationCard key={paper.id} paper={paper} index={index} onRead={() => setReading(index)} />)}
      </div>
      <a className="research-next" href="#techstack-heading" data-cursor="disable" onClick={event => {
        if (!smoother || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); smoother.scrollTo(".techstack", true, "top top");
      }}>Explore my tech stack <span aria-hidden="true">↓</span></a>
    </div>
    {reading !== null && createPortal(<dialog ref={dialog} className="research-reader" aria-labelledby="research-reader-title" onCancel={event => { event.preventDefault(); setReading(null); }}>
      <header><div><small>FULL PAPER · {papers[reading].journal}</small><h2 id="research-reader-title">{papers[reading].title}</h2></div><button type="button" aria-label="Close full paper" onClick={() => setReading(null)}>×</button></header>
      <div className="research-reader-toolbar"><span>Read, search or zoom the complete journal article.</span><a href={`/research/${papers[reading].id}.pdf`} target="_blank" rel="noopener noreferrer">Open PDF in new tab ↗</a><a href={`/research/${papers[reading].id}.pdf`} download>Download PDF ↓</a></div>
      <iframe src={`/research/${papers[reading].id}.pdf#view=FitH`} title={`Complete research paper: ${papers[reading].title}`} />
    </dialog>, document.body)}
  </section>;
}
