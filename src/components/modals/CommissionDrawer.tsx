"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { portfolioProfile } from "@/lib/fallbackData";
import type { Artwork, InquiryType } from "@/types/portfolio";

export function CommissionDrawer({
  open,
  onClose,
  artwork,
  selectedSize,
  selectedFrame,
}: {
  open: boolean;
  onClose: () => void;
  artwork: Artwork | null;
  selectedSize: string;
  selectedFrame: string;
}) {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [kind, setKind] = useState<InquiryType>(artwork ? "print_purchase" : "custom_poster");

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("modal-open");
    setKind(artwork ? "print_purchase" : "custom_poster");
    setStatus("");
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("modal-open");
    };
  }, [open, artwork, onClose]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const id = artwork?.id || "";
    const payload = {
      client_name: String(form.get("name") || ""),
      client_email: String(form.get("email") || ""),
      inquiry_type: kind,
      artwork_id: /^[0-9a-f-]{36}$/i.test(id) ? id : null,
      selected_size: selectedSize || null,
      selected_frame: selectedFrame || null,
      message: String(form.get("message") || ""),
      honeypot: String(form.get("website") || ""),
    };
    const subject = artwork ? `Portfolio enquiry: ${artwork.title}` : "Portfolio enquiry for Ronojoy Das";
    const body = [
      `Name: ${payload.client_name}`,
      `Email: ${payload.client_email}`,
      `Enquiry: ${payload.inquiry_type}`,
      artwork ? `Artwork: ${artwork.title} — ${artwork.client}` : "",
      `Size: ${payload.selected_size || "Not specified"}`,
      `Frame: ${payload.selected_frame || "Not specified"}`,
      "",
      payload.message,
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${portfolioProfile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app is ready with this enquiry. Review it and press send.");
    formElement.reset();
  }

  if (!open) return null;
  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="commission-drawer" role="dialog" aria-modal="true" aria-labelledby="commission-title">
        <button className="icon-button drawer-close" onClick={onClose} aria-label="Close enquiry form"><X /></button>
        <span className="eyebrow">A note to the studio / 01</span>
        <h2 id="commission-title">{artwork ? "Make this one yours." : "Let’s make something matter."}</h2>
        <p className="drawer-lead">{artwork ? artwork.title + " · " + selectedSize + " · " + selectedFrame : "Tell Ronojoy a little about your idea, shoot or commission."}</p>
        <form className="commission-form" onSubmit={submit}>
          <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>What are you looking for?
            <select value={kind} onChange={(event) => setKind(event.target.value as InquiryType)}>
              <option value="custom_poster">Poster or visual identity</option>
              <option value="photoshoot">Photography / photoshoot</option>
              <option value="print_purchase">Print enquiry</option>
            </select>
          </label>
          <label className="honeypot">Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <label>Your brief<textarea name="message" rows={4} minLength={8} maxLength={3000} required placeholder="A few lines about the project, timing and what you have in mind…" /></label>
          <button className="button-primary" disabled={submitting}>{submitting ? "Sending…" : "Send enquiry"} <ArrowUpRight size={15} /></button>
          <p className="form-status" role="status">{status}</p>
        </form>
        <a className="direct-email" href={"mailto:" + portfolioProfile.email}>{portfolioProfile.email} <ArrowUpRight size={13} /></a>
      </aside>
    </div>
  );
}
