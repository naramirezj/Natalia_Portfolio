import TiltSurface from "../components/TiltSurface";
import { useState } from "react";
import PageHeader from "../components/layout/PageHeader";
import ExperienceList from "../components/ExperienceList";
import { experiences, earlierExperiences } from "../data/experience";
import { projects, services } from "../constants";
export default function Engineering() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Python", "R", "Kotlin"];
  const visible = projects.filter(p => filter === "All" || p.tags.some(t => t.name === filter || filter === "R" && t.name === "Shiny"));
  return <main><div className="engineering-hero-backdrop"><PageHeader eyebrow="Engineering" title="Distributed systems. Useful experiences." description="Distributed cloud infrastructure, full-stack developer tools, and a new chapter in AI/ML engineering." /></div>
 <section className="page-shell"><div className="metrics-strip">{[["2M+", "Platform users"], ["15", "AWS deployment regions"], ["~20ms", "Metrics pipeline latency"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p className="fine-print">Scope and results from my engineering work at Genesys.</p></section>
 <section className="page-shell section-space"><p className="eyebrow">Professional experience</p><h2>Building for scale. Growing with purpose.</h2><ExperienceList items={experiences} expandFirst={2} /></section>
 <section className="page-shell section-space"><p className="eyebrow">Earlier experience & service</p><h2>A foundation in technology and people.</h2><ExperienceList items={earlierExperiences} /></section>
 <section className="page-shell section-space"><div className="section-heading"><div><p className="eyebrow">Selected projects</p><h2>Ideas put into practice.</h2></div><div className="filter-group" aria-label="Filter projects">{categories.map(c => <button aria-pressed={filter === c} key={c} onClick={() => setFilter(c)}>{c}</button>)}</div></div><div className="project-grid">{visible.map(p => <TiltSurface as="article" className="project-card" key={p.name}><img loading="lazy" src={p.image} alt={p.name} /><div><div className="tags">{p.tags.map(t => <span key={t.name}>{t.name}</span>)}</div><h3>{p.name}</h3><p>{p.description}</p><a className="text-link" href={p.source_code_link} target="_blank" rel="noreferrer">Explore project ↗</a></div></TiltSurface>)}</div></section>
 <section className="page-shell section-space"><p className="eyebrow">The toolkit</p><h2>Tools behind the work.</h2><div className="toolkit">{services.map(s => <TiltSurface key={s.title}><img loading="lazy" src={s.icon} alt="" /><div><h3>{s.title}</h3><p>{s.description}</p></div></TiltSurface>)}</div></section></main>;
}
