import { Link } from "react-router-dom";
import NataliaAgent from "../components/NataliaAgent";
import TiltSurface from "../components/TiltSurface";
import { services } from "../constants";
import { natalia_profile } from "../assets";
const sections = [["01", "Engineering", "/engineering", "Distributed systems, cloud infrastructure, and software built for the real world.", "Systems → impact"], ["02", "Community & Writing", "/writing", "Questions at the intersection of artificial intelligence, evaluation, and trust.", "Ideas → inquiry"], ["03", "Art & photography", "/art", "Paint, light, and a different way of paying attention.", "Observation → expression"], ["04", "Recognition", "/awards", "Milestones in technology, creative work, and athletics.", "Practice → progress"]];
export default function Home() {
  return <main>
  <div className="home-hero-backdrop"><section className="home-hero page-shell">
   <div><p className="eyebrow">Engineer · Artist · Creator</p><h1>Building distributed systems.<br /><span className="gradient-text">Exploring possibilities.</span></h1><p className="hero-copy">I’m Natalia Ramirez, a full-stack software engineer at Genesys, building scalable cloud architecture, partner-facing integrations, and developer tools for large-scale AI platforms.</p><p className="career-transition">Incoming Software Development Engineer, AI/ML · Genesys WEM · January 2027</p><p className="hero-copy hero-personal">Passionate about machine learning, painting, and running.{" "}<span>Hispanic in computing!</span></p><div className="actions"><Link className="button" to="/engineering">Explore my work ↗</Link><Link className="text-link" to="/about">A little about me →</Link></div></div>
   <div className="portrait-orbit"><img src={natalia_profile} alt="Natalia Ramirez" /><span className="orbit-label">Code. Question. Create.</span></div>
  </section></div>
  <NataliaAgent />
  <section className="page-shell section-space"><div className="section-heading"><div><p className="eyebrow">Explore the portfolio</p><h2>A few sides of my world.</h2></div><Link className="text-link" to="/about">Meet Natalia →</Link></div><div className="explore-grid">{sections.map(([n, title, path, copy, caption]) => <TiltSurface as={Link} className="explore-card" to={path} key={n}><span className="card-number">{n} / {caption}</span><h3>{title} <span>↗</span></h3><p>{copy}</p></TiltSurface>)}</div></section>
  <section className="page-shell section-space"><div className="section-heading"><div><p className="eyebrow">Hands-on engineering</p><h2>A few tools I build with.</h2></div><Link className="text-link" to="/engineering">Explore the full toolkit →</Link></div><div className="home-skills">{services.filter(s => ["Java", "React", "Python", "TypeScript"].includes(s.title)).map(s => <TiltSurface className="home-skill" key={s.title}><img src={s.icon} alt="" /><h3>{s.title}</h3><p>{s.description}</p></TiltSurface>)}</div></section>
  <section className="page-shell section-space"><Link className="essay-banner" to="/writing/beyond-accuracy"><p className="eyebrow">On the writing desk · Interactive draft</p><h2>Beyond Accuracy</h2><p>What does it take to trust an AI agent? Explore the gap between a correct answer and reliable system behavior.</p><span className="text-link">Explore the essay →</span></Link></section>
 </main>;
}
