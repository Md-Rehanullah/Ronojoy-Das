"use client";

import { ArrowUpRight } from "lucide-react";
import type { Artwork } from "@/types/portfolio";

export function HorizontalWall({
  artworks,
  onSelect,
}: {
  artworks: Artwork[];
  onSelect: (artwork: Artwork) => void;
}) {
  const featured = artworks.filter((item) => item.featured).slice(0, 4);
  return (
      <section className="wall-section" aria-label="Selected work gallery" data-reveal>
      <div className="wall-heading">
        <div><span className="eyebrow">A closer look / 2023—26</span><h2>Selected <em>work.</em></h2></div>
        <p>A few projects, with the original artwork and captions kept in view.</p>
      </div>
      <div className="wall-track">
        {featured.map((artwork, index) => (
          <button className={"wall-card wall-card-" + (index + 1)} key={artwork.id} onClick={() => onSelect(artwork)} data-cursor="Open" data-reveal>
            <span className="wall-card-number">0{index + 1} / FIELD NOTE</span>
            <div className="wall-image"><img src={artwork.image_url} alt={artwork.title + " for " + artwork.client} /></div>
            <div className="wall-card-meta"><span>{artwork.client}</span><span>{artwork.title}<ArrowUpRight size={14} /></span></div>
          </button>
        ))}
      </div>
      <div className="wall-progress"><span>DRAG / SCROLL</span><div><i /></div><span>01 — 04</span></div>
    </section>
  );
}
