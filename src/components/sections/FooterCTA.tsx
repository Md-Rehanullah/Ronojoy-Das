"use client";

import { ArrowDown, ArrowUpRight, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { portfolioProfile } from "@/lib/fallbackData";

export function FooterCTA() {
  return (
    <footer id="contact" className="footer-section" data-canvas>
      <div className="footer-top">
        <span className="eyebrow">A good idea deserves a good image.</span>
        <a href="#top"><ArrowDown size={15} /> Back to the top</a>
      </div>
      <div className="footer-main">
        <div className="footer-copy">
          <h2 className="footer-title">Let’s make<br /><em>it better.</em></h2>
          <p className="footer-intro">Bring the rough idea, the big brief or the small detail. Let’s turn it into design people remember.</p>
          <div className="footer-actions">
            <span className="footer-start-copy">Start a conversation</span>
            <div className="footer-direct-actions">
              <a className="footer-direct-action" href={"mailto:" + portfolioProfile.email}><Mail size={16} /><span>Email Ronojoy</span></a>
              <a className="footer-direct-action" href={"tel:" + portfolioProfile.sourcePhoneIntro.replace(/\s/g, "")}><Phone size={16} /><span>Call {portfolioProfile.sourcePhoneIntro}</span></a>
            </div>
          </div>
        </div>
        <div className="footer-artwork" aria-hidden="true">
          <span className="footer-orbit-label">A FEW GOOD IDEAS / 2023—26</span>
          <img className="footer-project-card footer-project-one" src="/artwork/cafe-craveza-poster.jpg" alt="" />
          <img className="footer-project-card footer-project-two" src="/artwork/soveh-social.jpg" alt="" />
          <img className="footer-project-card footer-project-three" src="/artwork/linkedin-banner-shippin.jpg" alt="" />
          <span className="footer-seal">MADE<br />TO MEAN<br />MORE</span>
        </div>
      </div>
      <div className="footer-details-grid">
        <section className="footer-detail-column">
          <h3 className="footer-detail-title">Contact</h3>
          <div className="footer-contact-details">
            <a href={"mailto:" + portfolioProfile.email}><Mail size={15} /><span>{portfolioProfile.email}</span><ArrowUpRight size={13} /></a>
            <a href={"tel:" + portfolioProfile.sourcePhoneIntro.replace(/\s/g, "")}><Phone size={15} /><span>{portfolioProfile.sourcePhoneIntro}</span><ArrowUpRight size={13} /></a>
          </div>
        </section>
        <section className="footer-detail-column">
          <h3 className="footer-detail-title">Follow me</h3>
          <div className="footer-socials">
            <a className="social-link" href={portfolioProfile.instagram} target="_blank" rel="noreferrer" aria-label="Follow Ronojoy Das on Instagram"><Instagram size={16} /><span>@dr.design0901</span></a>
            <span className="social-link is-pending" aria-disabled="true" title="LinkedIn profile link to be added"><Linkedin size={16} /><span>LinkedIn</span></span>
          </div>
        </section>
      </div>
      <div className="footer-bottom"><span>Ronojoy Das / Visual design & photography</span><span>Independent · Kolkata, India</span><span className="mono">© 2025—26</span><span className="footer-powered">Powered by <a href="https://atlasthought.dev" target="_blank" rel="noopener noreferrer">atlasTHOUGHT</a></span></div>
    </footer>
  );
}