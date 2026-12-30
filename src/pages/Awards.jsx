import RaceResults from "../components/RaceResults";
import PageHeader from "../components/layout/PageHeader";
import { academicHonors, leadershipRoles } from "../data/recognition";

export default function Awards() {
  return (
    <main>
      <PageHeader
        eyebrow="Recognition & leadership"
        title="Milestones with meaning."
        description="Engineering achievements, creative publications, academic honors, and elected roles—alongside the finish lines that mark my life beyond work."
      />
      <section className="page-shell section-space" aria-labelledby="engineering-recognition">
        <p className="eyebrow">Technical recognition</p>
        <h2 id="engineering-recognition">CostPilot — CREATE Hackathon Winner</h2>
        <article className="recognition-feature">
          <div>
            <p>CostPilot, a multi-agent system powered by Amazon Bedrock, analyzed AWS infrastructure, logs, and application data to give cost reduction recommendations.</p>
            <p>The prototype identified an estimated <strong>$419K in annual savings</strong>.</p>
            <div className="tags recognition-tags" aria-label="CostPilot technologies">
              {["Python", "FastMCP", "React", "Amazon Bedrock"].map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          <div className="recognition-stat"><strong>$419K</strong><span>Estimated annual savings<br />identified by the prototype</span></div>
        </article>
      </section>
      <section className="page-shell section-space" aria-labelledby="academic-honors">
        <p className="eyebrow">Academic achievement</p>
        <h2 id="academic-honors">Honors at Grinnell.</h2>
        <div className="recognition-grid">
          {academicHonors.map((honor) => (
            <article className="recognition-card" key={honor.title}>
              <p className="recognition-meta">{honor.institution}</p>
              <h3>{honor.title}</h3>
              <p>{honor.description}</p>
              {honor.terms && <ul className="honor-terms" aria-label="Dean’s List semesters">{honor.terms.map((term) => <li key={term}>{term}</li>)}</ul>}
            </article>
          ))}
        </div>
      </section>
      <section className="page-shell section-space" aria-labelledby="leadership-heading">
        <p className="eyebrow">Leadership & service</p>
        <h2 id="leadership-heading">Representing students. Building community.</h2>
        <div className="leadership-list">
          {leadershipRoles.map((role) => (
            <article className="leadership-role" key={role.title}>
              <div><p className="recognition-meta">{role.period}</p><p>{role.organization}</p></div>
              <div><h3>{role.title}</h3><p>{role.description}</p><ul>{role.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul></div>
            </article>
          ))}
        </div>
      </section>
      <section className="page-shell section-space" aria-labelledby="photography-publication">
        <p className="eyebrow">Creative publications</p>
        <h2 id="photography-publication">Published photography.</h2>
        <article className="recognition-card publication-card">
          <div><h3>The Grinnell Review</h3><p>Selected photographs published in the Grinnell Review magazine. Explore the collection in the digital edition.</p></div>
          <a className="button" href="https://heyzine.com/flip-book/afdd950b9a.html#page/25" target="_blank" rel="noreferrer">View the publication</a>
        </article>
      </section>
      <section className="page-shell section-space" aria-labelledby="athletics-heading">
        <div className="section-heading"><div><p className="eyebrow">Athletics</p><h2 id="athletics-heading">Race-day milestones.</h2></div></div>
        <div className="running-story">
          <figure><img loading="lazy" src="/about/finish-line.jpg" alt="Runners crossing the finish line at the National Women’s event." /><figcaption>At the finish line.</figcaption></figure>
          <RaceResults />
        </div>
      </section>
    </main>
  );
}
