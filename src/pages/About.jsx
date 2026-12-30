import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/layout/PageHeader";

const perspectives = [
  {
    id: "build", label: "Build", title: "Curiosity becomes something useful.",
    description: "As a software engineer at Genesys, I work on distributed cloud systems. I’m joining the WEM AI/ML engineering team on January 1, 2027. This experience keeps me asking how technologies should be evaluated, governed, and deployed.",
    image: "/gallery/techconference.jpg", alt: "Colorful lights and an audience at a technology conference.",
    caption: "Following ideas into new spaces.", link: "/engineering", action: "Explore my engineering work",
  },
  {
    id: "create", label: "Create", title: "Another way to explore a question.",
    description: "Painting and drawing give me room to experiment with texture, perspective, and the relationship between people and technology. Photography brings that same attention to everyday life.",
    image: "/gallery/portrait-and-camera.png", alt: "Charcoal portrait of a person wearing a virtual reality headset, with the camera lens visible above their face.",
    caption: "Portrait and Camera · Charcoal", link: "/art", action: "Step into the collection",
  },
  {
    id: "explore", label: "Explore", title: "Pay attention. There is always more to see.",
    description: "From a quiet landscape to a busy street, I enjoy noticing the details that give a place its character. My photographs collect these moments of light, color, and everyday life.",
    image: "/gallery/icelandwater.jpg", alt: "A calm blue lake surrounded by mountains in Iceland.",
    caption: "Still water, Iceland", link: "/art", action: "Browse my photography",
  },

];

export default function About() {
  const [active, setActive] = useState("build");
  const perspective = perspectives.find((item) => item.id === active);

  return (
    <main>
      <PageHeader eyebrow="About me" title="A curious mind. A creative life." description="Engineering, art, and photography. Different ways of exploring the world, connected by curiosity and a love of the process." />
      <section className="page-shell about-intro">
        <div>
          <p className="eyebrow">A little of my story</p>
          <h2>From Querétaro,<br />with curiosity.</h2>
        </div>
        <div>
          <p>I grew up in Querétaro, Mexico, and moved to the United States to study Computer Science at Grinnell College.</p>
          <p>Today, I build cloud systems at Genesys and explore broader questions about artificial intelligence and trustworthy technology. Outside engineering, I make art and take photographs.</p>
        </div>
      </section>
      <section className="page-shell section-space" aria-labelledby="perspectives-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Three connected perspectives</p><h2 id="perspectives-heading">What keeps me moving.</h2></div>
          <p className="about-hint">Choose a perspective to explore.</p>
        </div>
        <div className="perspective-switcher" role="group" aria-label="Explore my interests">
          {perspectives.map((item, index) => (
            <button key={item.id} aria-pressed={active === item.id} aria-controls="perspective-panel" onClick={() => setActive(item.id)}>
              <span>0{index + 1}</span>{item.label}<span className="perspective-dot" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div id="perspective-panel" className={`perspective-panel perspective-${active}`}>
          <figure><img src={perspective.image} alt={perspective.alt} /><figcaption>{perspective.caption}</figcaption></figure>
          <div className="perspective-copy" aria-live="polite">
            <p className="eyebrow">{perspective.label} / Natalia beyond the résumé</p>
            <h3>{perspective.title}</h3><p>{perspective.description}</p>
            <Link className="text-link" to={perspective.link}>{perspective.action} →</Link>
          </div>
        </div>
      </section>
      <section className="page-shell section-space about-photo-strip" aria-label="Moments through my lens">
        <figure><img loading="lazy" src="/gallery/celebration.jpg" alt="Colorful papel picado overhead on a sunlit street." /><figcaption>Color in the everyday.</figcaption></figure>
        <figure><img loading="lazy" src="/gallery/osloopera.jpg" alt="A golden sunset over the Oslo Opera House." /><figcaption>A pause for the light.</figcaption></figure>
        <Link to="/art"><span className="eyebrow">Through my lens</span><h2>There’s more<br />to the story.</h2><span className="text-link">Explore art & photography →</span></Link>
      </section>
    </main>
  );
}
