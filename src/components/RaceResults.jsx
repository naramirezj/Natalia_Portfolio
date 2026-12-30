import { raceResults } from "../data/raceResults";

export default function RaceResults() {
  return (
    <div className="race-results">
      {raceResults.map((race) => (
        <article className="race-result" key={race.name}>
          <div className="race-distance" aria-hidden="true">{race.distance}</div>
          <div>
            <p className="eyebrow">{race.date} · {race.location}</p>
            <h3>{race.name}</h3>
            <p className="race-placement">{race.placement}</p>
            <a className="text-link" href={race.url} target="_blank" rel="noreferrer">
              Official result ↗
            </a>
          </div>
          <div className="race-pace"><strong>{race.pace}</strong><span>{race.paceUnit} · Average pace</span></div>
        </article>
      ))}
    </div>
  );
}
