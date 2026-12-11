"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import type { Artwork } from "@/types/portfolio";

const frameOptions = ["Gallery wrap", "Matte black", "Natural oak", "Archival white"];
const sizeOptions = ["12 × 18 in", "24 × 36 in", "36 × 48 in"];

export function WallPreviewModal({
  artwork,
  onClose,
  onOrder,
}: {
  artwork: Artwork | null;
  onClose: () => void;
  onOrder: (artwork: Artwork, size: string, frame: string) => void;
}) {
  const [roomView, setRoomView] = useState(false);
  const [frame, setFrame] = useState(frameOptions[1]);
  const [size, setSize] = useState(sizeOptions[1]);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!artwork) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("modal-open");
    };
  }, [artwork, onClose]);

  if (!ready || !artwork) return null;
  return createPortal(
    <div className="modal-backdrop" role="presentation" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="artwork-modal" role="dialog" aria-modal="true" aria-labelledby="artwork-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close artwork preview"><X /></button>
        <div className={roomView ? "modal-art room-mode" : "modal-art"}>
          {roomView ? (
            <div className="modal-art-wall"><div className={"room-frame frame-" + frame.toLowerCase().replaceAll(" ", "-")}><img src={artwork.image_url} alt={artwork.title + " by Ronojoy Das"} /></div><div className="room-console" /></div>
          ) : (
            <img className="modal-large-art" src={artwork.image_url} alt={artwork.title + " by Ronojoy Das"} />
          )}
          <span className="modal-index">RD / {String(artwork.sort_order).padStart(2, "0")}</span>
          <span className="modal-art-label">{roomView ? "ROOM PREVIEW / SCALE APPROXIMATE" : "SELECTED WORK / " + artwork.year}</span>
        </div>
        <div className="modal-content">
          <div className="modal-copy">
            <span className="eyebrow">{artwork.client} / {artwork.category}</span>
            <h2 id="artwork-title">{artwork.title}</h2>
            <p>{artwork.description}</p>
            <div className="modal-specs">
              <div><span>Medium</span><b>{artwork.print_medium || "Available on request"}</b></div>
              <div><span>Format</span><b>{artwork.dimensions || "Discuss a custom size"}</b></div>
              {artwork.category === "photography" && artwork.exif_settings && <div><span>Capture</span><b>{artwork.exif_settings}</b></div>}
            </div>
          </div>
          <div className="modal-controls">
            <button className={roomView ? "toggle-row is-on" : "toggle-row"} onClick={() => setRoomView(!roomView)} aria-pressed={roomView}><span>Preview on a wall</span><i /></button>
            <label className="select-label">Print size<select value={size} onChange={(event) => setSize(event.target.value)}>{sizeOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label className="select-label">Frame style<select value={frame} onChange={(event) => setFrame(event.target.value)}>{frameOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
            <button className="button-primary modal-order" onClick={() => onOrder(artwork, size, frame)}>Enquire about this work <ArrowUpRight size={15} /></button>
            <small>Print and edition details are confirmed with Ronojoy before any order.</small>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
