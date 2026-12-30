import { Link } from "react-router-dom";
import PageHeader from "../components/layout/PageHeader";
import { collegeWorks, conferenceTalks } from "../data/writing";

export default function Writing() {
  return (
    <main>
      <PageHeader
        eyebrow="Community & Writing"
        title="Ideas on the page. Conversations beyond it."
        description="College writing across literature and neuroscience; conference workshops on connection and communication; and ongoing research into trustworthy technology."
      />
      <nav className="page-shell writing-navigation" aria-label="Writing sections">
        <a href="#college-work">College work</a>
        <a href="#conference-talks">Conference talks</a>
        <a href="#research-notebook">Research notebook</a>
      </nav>
      <section id="college-work" className="page-shell section-space writing-section" aria-labelledby="college-heading">
        <p className="eyebrow">From Grinnell College</p>
        <h2 id="college-heading">Research & selected writing.</h2>
        {collegeWorks.length ? (
          <div className="writing-grid">
            {collegeWorks.map((work) => (
              <article className="writing-card" key={work.href}>
                <p className="writing-meta">{[work.context, work.year].filter(Boolean).join(" · ")}</p>
                <div className="tags writing-topics">{work.topics?.map((topic) => <span key={topic}>{topic}</span>)}</div>
                <h3>{work.title}</h3>
                {work.subtitle && <p className="writing-subtitle">{work.subtitle}</p>}
                <p>{work.description}</p>
                <p className="writing-authors">{work.authors}</p>
                <a className="text-link" href={work.href} target="_blank" rel="noreferrer">Read PDF · {work.pages} pages</a>
              </article>
            ))}
          </div>
        ) : (
          <div className="writing-pending"><p>Selected college papers and projects are being curated for this collection.</p></div>
        )}
      </section>
      <section id="conference-talks" className="page-shell section-space writing-section" aria-labelledby="talks-heading">
        <p className="eyebrow">On stage</p>
        <h2 id="talks-heading">Conference talks.</h2>
        {conferenceTalks.length ? (
          <div className="writing-grid">
            {conferenceTalks.map((talk) => (
              <article className="writing-card talk-card" key={`${talk.event}-${talk.title}`}>
                <p className="writing-meta">{[talk.event, talk.date].filter(Boolean).join(" · ")}</p>
                <p className="talk-format">{talk.format}</p>
                <h3>{talk.title}</h3>
                {talk.subtitle && <p className="writing-subtitle">{talk.subtitle}</p>}
                <p>{talk.description}</p>
                <div className="tags writing-topics">{talk.topics?.map((topic) => <span key={topic}>{topic}</span>)}</div>
                {(talk.slidesUrl || talk.recordingUrl) && <div className="actions">
                  {talk.slidesUrl && <a className="text-link" href={talk.slidesUrl} target="_blank" rel="noreferrer">View slides</a>}
                  {talk.recordingUrl && <a className="text-link" href={talk.recordingUrl} target="_blank" rel="noreferrer">Watch the talk</a>}
                </div>}
              </article>
            ))}
          </div>
        ) : (
          <div className="writing-pending talk-card"><h3>Two talks to share.</h3><p>Talk details and presentation materials will be added here soon.</p></div>
        )}
      </section>
      <section id="research-notebook" className="page-shell section-space writing-section" aria-labelledby="notebook-heading">
        <p className="eyebrow">Research notebook</p>
        <h2 id="notebook-heading">Questions I’m exploring now.</h2>
        <article className="essay-banner writing-feature">
          <p className="writing-meta">Interactive draft · In development</p>
          <h3>Beyond Accuracy: Evaluating Trustworthy AI Agents</h3>
          <p>An ongoing essay exploring AI evaluation benchmarks, multi-agent assessment, and the limitations of measuring model performance independently of system behavior.</p>
          <Link className="button" to="/writing/beyond-accuracy">Explore the essay</Link>
        </article>
      </section>
    </main>
  );
}
