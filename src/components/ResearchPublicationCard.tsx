import type { ResearchPaper } from "./researchPapers";

const categories = ["Model adaptation", "Expert routing", "Benchmark evaluation", "Cross-lingual representations"];

export default function ResearchPublicationCard({ paper, index, onRead }: {
  paper: ResearchPaper; index: number; onRead: () => void;
}) {
  return <article className="publication-card" aria-labelledby={`publication-${paper.id}`}>
    <div className="publication-top">
      <div className="publication-heading">
        <p className="publication-category"><span>{String(index + 1).padStart(2, "0")}</span>{categories[index]}</p>
        <p className="publication-journal">{paper.journal}</p>
        <p className="publication-issue">{paper.issue}</p>
      </div>
      <button className="publication-preview" onClick={onRead} type="button" aria-label={`Preview ${paper.title}`} data-cursor="disable">
        <img src={`/images/research/${paper.id}.png`} alt="" width="495" height="700" loading="lazy" decoding="async" />
        <span>PDF <span aria-hidden="true">↗</span></span>
      </button>
    </div>
    <h3 id={`publication-${paper.id}`}>{paper.title}</h3>
    <p className="publication-summary">{paper.summary}</p>
    <ul className="publication-methods" aria-label="Research skills and methods">{paper.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
    <details className="publication-finding"><summary>Key finding <span aria-hidden="true">+</span></summary><p>{paper.finding}</p></details>
    <footer className="publication-footer">
      <span className="publication-author">Mine <span>· Author</span></span>
      <div className="publication-actions"><button type="button" onClick={onRead} data-cursor="disable">Read paper <span aria-hidden="true">↗</span><span className="publication-sr">: {paper.title}</span></button><a href={paper.url} target="_blank" rel="noopener noreferrer" data-cursor="disable">Journal <span aria-hidden="true">↗</span><span className="publication-sr">: {paper.journal} (opens in a new tab)</span></a></div>
    </footer>
  </article>;
}
