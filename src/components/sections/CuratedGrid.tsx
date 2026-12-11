"use client";

import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import type { Artwork, ArtworkCategory } from "@/types/portfolio";

const filters: Array<{ label: string; value: "all" | ArtworkCategory[] }> = [
  { label: "All work", value: "all" },
  { label: "Poster design", value: ["poster"] },
  { label: "Social media posts", value: ["social"] },
  { label: "Carousel design", value: ["carousel"] },
  { label: "Printable design", value: ["printable"] },
  { label: "Branding & identity", value: ["brand_identity"] },
  { label: "Work for Shippin", value: ["shippin"] },
  { label: "LinkedIn banners", value: ["linkedin"] },
  { label: "Other works", value: ["other"] },
  { label: "Photography", value: ["photography"] },
];

export function CuratedGrid({
  artworks,
  onSelect,
  clientFilter,
  onResetClient,
}: {
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
  clientFilter?: string | null;
  onResetClient?: () => void;
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const visibleGroups = useMemo(() => filters.slice(1)
    .filter((item) => filter === "all" || item.value === filter)
    .map((item) => ({ label: item.label, artworks: artworks.filter((artwork) => item.value.includes(artwork.category)) })), [artworks, filter]);
  const visible = visibleGroups.flatMap((group) => group.artworks);

  return (
    <section id="work" className="curated-section section-pad" data-reveal data-canvas>
      <div className="section-head curated-heading">
        <div><span className="eyebrow">The complete portfolio / {artworks.length} projects</span><h2>Portfolio <em>archive.</em></h2></div>
        <div className="curated-intro"><span className="eyebrow">Posters · social · identity · print</span><p>Browse the original categories, with each project’s caption, client and available context.</p></div>
      </div>
      {clientFilter && <button className="client-filter-reset" type="button" onClick={onResetClient}>Showing work for {clientFilter}<span>Show all clients ×</span></button>}
      <div className="filter-row" role="group" aria-label="Filter selected work">
        {filters.map((item) => (
          <button key={item.label} className={filter === item.value ? "filter-chip is-active" : "filter-chip"} onClick={() => setFilter(item.value)}>
            {item.label}<span>{item.value === "all" ? artworks.length : artworks.filter((a) => item.value.includes(a.category)).length}</span>
          </button>
        ))}
      </div>
      <div className="work-filter-heading"><span className="eyebrow">Showing /</span><h3>{filters.find((item) => item.value === filter)?.label ?? "All work"}</h3><span className="mono">{visible.length.toString().padStart(2, "0")} PROJECTS</span></div>
      {visibleGroups.map((group) => <section className="work-category" key={group.label} data-canvas>
        <div className="work-category-heading"><h3>{group.label}</h3><span className="eyebrow">Category / {group.artworks.length.toString().padStart(2, "0")} works</span></div>
        {group.artworks.length ? <div className="category-grid">
          {group.artworks.map((artwork, index) => (
            <button key={artwork.id} className={artwork.category === "linkedin" ? `art-card linkedin-banner-card${artwork.image_url.includes("linkedin-banner-campaign") ? " linkedin-banner-campaign-card" : ""}${artwork.image_url.includes("linkedin-banner-craftiq") ? " linkedin-banner-craftiq-card" : ""}` : "art-card"} onClick={() => onSelect(artwork)} data-cursor="View" data-reveal style={{ ["--canvas-delay" as string]: (Math.min(index, 6) * 85) + "ms" }}>
              <div className="art-card-image" style={{ aspectRatio: artwork.aspect_ratio ? String(artwork.aspect_ratio) : undefined }}><img src={artwork.image_url} alt={artwork.title + " — " + artwork.client} loading="lazy" /><span className="art-open"><ArrowUpRight size={18} /></span></div>
              <div className="art-card-title"><div><span>{artwork.category === "photography" ? "Photography" : artwork.client}</span><h3>{artwork.title}</h3></div><span className="mono">{artwork.year}</span></div>
            </button>
          ))}
        </div> : <div className="photo-empty"><h3>Photowalks, portraits and street stories.</h3><p>The photography portfolio is linked separately.</p><a className="button-primary" href="https://ronojoy-photography.netlify.app/" target="_blank" rel="noreferrer">Open photography portfolio <ArrowUpRight size={15} /></a></div>}
      </section>)}
    </section>
  );
}
