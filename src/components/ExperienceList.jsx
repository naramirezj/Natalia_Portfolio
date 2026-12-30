export default function ExperienceList({ items, expandFirst = 0 }) {
  return (
    <div className="career-list">
      {items.map((experience, index) => (
        <article className="career-row" key={`${experience.company}-${experience.title}`}>
          <div className="career-date">
            <span className="timeline-dot" aria-hidden="true" />{experience.period}
            <p>{experience.company}</p>
          </div>
          <div>
            {experience.status && <p className="career-status">{experience.status}</p>}
            <h3>{experience.title}</h3>
            <p>{experience.description}</p>
            {experience.bullets.length > 0 && (
              <details open={index < expandFirst}>
                <summary>Contributions & impact</summary>
                <ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </details>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
