"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { portfolioProfile } from "@/lib/fallbackData";

export function HeroSection({ onCommission }: { onCommission: () => void }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title-line, .hero-intro, .hero-actions", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.from(".hero-stage", {
        y: 42,
        opacity: 0,
        scale: 0.96,
        duration: 1.15,
        ease: "power3.out",
        delay: 0.25,
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="top" className="hero-section" data-canvas>
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Ronojoy Das, the designer, home"><strong>Ronojoy Das</strong><span>The designer</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Selected work <span>04</span></a>
          <a href="#clients">Clients</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="header-cta" onClick={onCommission}>Start a project <ArrowUpRight size={14} /></button>
      </header>

      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="live-dot" /> Independent designer & photographer · Kolkata, India</div>
          <h1>
            <span className="hero-title-line">Ideas</span>
            <span className="hero-title-line title-indent">with a</span>
            <span className="hero-title-line title-indent">point of</span>
            <span className="hero-title-line hero-title-final"><em>view.</em></span>
          </h1>
          <p className="hero-intro">{portfolioProfile.statement}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore selected work <ArrowDown size={15} /></a>
            <a className="button-text" href={portfolioProfile.photographyUrl} target="_blank" rel="noreferrer">Photography portfolio <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="hero-art-wrap hero-sticker-stage">
          <span className="hero-avatar-sticker hero-floating-sticker" aria-label="Ronojoy Das illustrated sticker"><img src="/artwork/ronojoy-avatar.png" alt="Ronojoy Das illustrated sticker" /><i className="hero-sticker-label"><small>The Designer</small><b>Ronojoy Das</b></i></span>
        </div>
      </div>
      <div className="hero-bottomline">
        <span>Visual language for people and places</span>
        <a href="#about">Scroll to explore <ArrowDown size={13} /></a>
        <span className="mono">© RD — 2025</span>
      </div>
    </section>
  );
}
