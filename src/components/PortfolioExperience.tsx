"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { CommissionDrawer } from "@/components/modals/CommissionDrawer";
import { WallPreviewModal } from "@/components/modals/WallPreviewModal";
import { CraftComparison } from "@/components/sections/CraftComparison";
import { CuratedGrid } from "@/components/sections/CuratedGrid";
import { FooterCTA } from "@/components/sections/FooterCTA";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollReveals } from "@/components/ui/ScrollReveals";
import { portfolioProfile, specialtyList } from "@/lib/fallbackData";
import type { Artwork } from "@/types/portfolio";

export function PortfolioExperience({ initialArtworks }: { initialArtworks: Artwork[] }) {
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [commissionArtwork, setCommissionArtwork] = useState<Artwork | null>(null);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [orderDetails, setOrderDetails] = useState({ size: "24 × 36 in", frame: "Matte black" });
  const artworks = useMemo(() => initialArtworks, [initialArtworks]);
  const gridArtworks = selectedClient
    ? artworks.filter((artwork) => (artwork.client || "").toLowerCase().includes(selectedClient.toLowerCase()))
    : artworks;
  const openCommission = () => {
    setCommissionArtwork(null);
    setCommissionOpen(true);
  };

  function order(artwork: Artwork, size: string, frame: string) {
    setOrderDetails({ size, frame });
    setCommissionArtwork(artwork);
    setSelected(null);
    setCommissionOpen(true);
  }

  return (
    <main>
      <HeroSection onCommission={openCommission} />
      <section id="about" className="about-section section-pad" data-reveal data-canvas>
        <div className="about-topline"><span className="eyebrow">A little about the eye behind it</span><span className="mono">22°34’N — 88°22’E</span></div>
        <div className="about-grid" data-reveal>
          <div className="about-portrait">
            <img className="portrait-photo" src="/artwork/ronojoy-portrait.jpg" alt="Portrait of Ronojoy Das" loading="lazy" />
            <span className="portrait-mark">RD / 199?</span>
          </div>
          <div className="about-copy">
            <h2>Good design<br />is a feeling<br /><em>you remember.</em></h2>
            <p>{portfolioProfile.bio}</p>
            <p className="source-closing-line">{portfolioProfile.closingLine}</p>

            <div className="source-experience">
              <div className="experience-heading"><span className="eyebrow">Experience / selected clients</span><strong className="experience-stat">10+<small>corporate clients</small></strong></div>
              <div className="experience-cards">{portfolioProfile.experience.map((item, index) => <article className="experience-card" data-reveal key={item.client}><span>0{index + 1}</span><b>{item.client}</b><small>{item.detail}</small></article>)}</div>
            </div>
            <p className="about-quote">“{portfolioProfile.statement}”</p>
            <div className="specialty-list">{specialtyList.map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b><ArrowUpRight size={15} /></div>)}</div>
            <a className="text-link" href={portfolioProfile.photographyUrl} target="_blank" rel="noreferrer">Explore the photography portfolio <ArrowUpRight size={14} /></a>            <div className="about-follow"><span className="eyebrow">Follow me</span><div className="social-links">
              <a className="social-link" href={portfolioProfile.instagram} target="_blank" rel="noreferrer" aria-label="Follow Ronojoy Das on Instagram"><Instagram size={16} /><span>Instagram</span><ArrowUpRight size={13} /></a>
              <span className="social-link is-pending" aria-disabled="true" title="LinkedIn profile link to be added"><Linkedin size={16} /><span>LinkedIn</span><small>LINK SOON</small></span>
            </div></div>

          </div>
        </div>
      </section>

      <section id="clients" className="clients-section section-pad" data-reveal data-canvas>
        <div className="clients-heading"><div><span className="eyebrow">01—08 / brands & collaborators</span><h2>Good work,<br />made <em>together.</em></h2></div><p>Brands and teams Ronojoy has worked with. Selected project matches are marked below.</p></div>
        <div className="brand-grid">
          {[
            ["Café Craveza", true], ["Craftiq Bureau", true], ["6o6 Studio", true], ["Muzik Craze", true],
            ["Soveh", true], ["Shippin", true], ["SMOKI WOK", true], ["Emami Limited", true],
          ].map(([name, featured]) => featured ? (
            <button className="brand-card has-work" type="button" key={String(name)} onClick={() => { setSelectedClient(String(name)); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}>
              <span className="brand-card-index">CLIENT / SELECTED</span>
              <span className="brand-wordmark">{name}</span>
              <span className="brand-card-status">VIEW WORK ↗</span>
            </button>
          ) : (
            <div className="brand-card" key={String(name)}>
              <span className="brand-card-index">CLIENT / SELECTED</span><span className="brand-wordmark">{name}</span><span className="brand-card-status">ORIGINAL PROFILE</span>
            </div>
          ))}
        </div>
        <p className="clients-note">Featured project matches are shown in the gallery; additional client names come from the original portfolio profile.</p>
        <a className="clients-work-link" href="#work"><span>From collaboration to creation</span><svg viewBox="0 0 120 24" aria-hidden="true"><path d="M1 12h108m-12-9 12 9-12 9" /></svg></a>
      </section>

      <CuratedGrid key={selectedClient || "all-clients"} artworks={gridArtworks} onSelect={setSelected} clientFilter={selectedClient} onResetClient={() => setSelectedClient(null)} />
      <CraftComparison />
      <section className="process-section section-pad" data-reveal data-canvas>
        <div><span className="eyebrow">How the work gets made</span><h2>Clear thinking.<br /><em>Careful making.</em></h2></div>
        <div className="process-list">
          <article data-reveal><span>01 / Listen</span><h3>Find the real brief.</h3><p>Understand the audience, the context and the feeling the work should leave behind.</p></article>
          <article data-reveal><span>02 / Shape</span><h3>Make the idea visible.</h3><p>Build a visual direction with a point of view, then refine the type, colour and image.</p></article>
          <article data-reveal><span>03 / Release</span><h3>Ready for the world.</h3><p>Prepare the final design for the platform, page or print surface it needs to live on.</p></article>
        </div>
      </section>
      <div className="photo-callout" data-reveal data-canvas>
        <div className="photo-copy"><span className="eyebrow">Photography / photowalks / portraits</span><h2>Stories found<br />in the <em>in-between.</em></h2><p>Faces, places and the small details worth a second look.</p></div>
        <div className="photo-viewfinder" aria-hidden="true"><div className="photo-frame"><img src="/artwork/ronojoy-portrait.jpg" alt="" /><span className="focus-reticle" /><span className="finder-label">PORTRAIT / FIELD NOTES</span><i className="focus-corner focus-tl" /><i className="focus-corner focus-tr" /><i className="focus-corner focus-bl" /><i className="focus-corner focus-br" /></div><div className="photo-film-label"><span>01 / 03</span><span>STREET · PORTRAIT · OBSERVATION</span></div></div>
        <a className="button-outline" href={portfolioProfile.photographyUrl} target="_blank" rel="noreferrer">Visit photography portfolio <ArrowUpRight size={15} /></a>
      </div>
      <FooterCTA />
      <ScrollReveals />

      <WallPreviewModal artwork={selected} onClose={() => setSelected(null)} onOrder={order} />
      <CommissionDrawer
        open={commissionOpen}
        onClose={() => setCommissionOpen(false)}
        artwork={commissionArtwork}
        selectedSize={orderDetails.size}
        selectedFrame={orderDetails.frame}
      />
    </main>
  );
}
