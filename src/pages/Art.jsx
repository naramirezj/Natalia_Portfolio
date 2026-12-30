import { useEffect, useRef, useState } from "react";
import ArtworkImage from "../components/ArtworkImage";
import PageHeader from "../components/layout/PageHeader";

function getDescription(item) {
  return item.category === "Photography" ? item.alt : item.description;
}

export default function Art() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const dialog = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    async function loadGallery() {
      try {
        const response = await fetch("/gallery/manifest.json", { signal: controller.signal });
        if (!response.ok) throw new Error("Gallery could not be loaded.");
        setItems(await response.json());
        setLoading(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError("Gallery could not be loaded. Please try again later.");
          setLoading(false);
        }
      }
    }
    loadGallery();
    return () => controller.abort();
  }, []);

  function open(item) {
    setSelected(item);
    dialog.current.showModal();
  }

  const visible = items.filter((item) => filter === "All" || item.category === filter);

  return (
    <main>
      <PageHeader eyebrow="Art & photography" title="A different way of seeing." description="Charcoal, acrylic, and moments captured through a lens. A space for the creative work beyond engineering." />
      <section className="page-shell section-space">
        <div className="section-heading">
          <h2>Selected collection</h2>
          <div className="filter-group" aria-label="Filter artwork">
            {["All", "Paintings", "Photography"].map((category) => (
              <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
            ))}
          </div>
        </div>
        {error ? <p role="alert">{error}</p> : loading ? <p role="status">Loading the collection…</p> : visible.length ? (
          <div className="gallery-grid">
            {visible.map((item) => (
              <button className="artwork" key={item.src} onClick={() => open(item)}>
                <ArtworkImage item={item} loading="lazy" />
                <span>
                  {item.title && <strong>{item.title}</strong>}
                  <small>{item.category}{item.year ? ` · ${item.year}` : ""}</small>
                  {getDescription(item) && <span className="artwork-description">{getDescription(item)}</span>}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="gallery-empty"><div className="abstract-art" aria-hidden="true"><i /><i /><i /></div><h3>A collection in the making.</h3><p>{filter === "All" ? "Paintings and photographs will appear here as the collection is curated." : `No ${filter.toLowerCase()} have been added yet.`}</p></div>
        )}
      </section>
      <dialog ref={dialog} className="art-dialog" aria-labelledby={selected?.title ? "artwork-title" : undefined} aria-label={selected?.title ? undefined : "Artwork viewer"} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <button className="dialog-close" onClick={() => dialog.current.close()} aria-label="Close artwork">✕</button>
        {selected && <><ArtworkImage item={selected} />{selected.title && <h2 id="artwork-title">{selected.title}</h2>}<p>{[selected.category, selected.year].filter(Boolean).join(" · ")}</p>{getDescription(selected) && <p>{getDescription(selected)}</p>}</>}
      </dialog>
    </main>
  );
}
