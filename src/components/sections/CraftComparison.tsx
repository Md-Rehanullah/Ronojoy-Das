"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";

export function CraftComparison() {
  const [value, setValue] = useState(58);
  return (
    <section className="craft-section section-pad" data-canvas>
      <div className="craft-copy">
        <span className="eyebrow">01 / Image-making</span>
        <h2>From first read<br />to <em>final feeling.</em></h2>
        <p>A quick palette study on the Regalia 2025 poster. The left view is an illustrative monochrome proof; the published artwork is on the right.</p>
        <div className="craft-caption"><span>Proof / tone</span><span>Colour / release</span></div>
      </div>
      <div className="comparison-shell">
        <div className="comparison-frame">
          <img className="comparison-base" src="/artwork/muzik-craze-poster.jpg" alt="Regalia 2025 poster in full colour" />
          <div className="comparison-reveal" style={{ clipPath: "inset(0 " + (100 - value) + "% 0 0)" }}>
            <img src="/artwork/muzik-craze-poster.jpg" alt="Illustrative monochrome proof view of the same poster" />
          </div>
          <div className="comparison-divider" style={{ left: value + "%" }}><span><ArrowLeftRight size={14} /></span></div>
          <div className="comparison-label label-proof">PALETTE PROOF</div>
          <div className="comparison-label label-final">FINAL ARTWORK</div>
          <input aria-label="Compare monochrome proof and final poster" type="range" min="8" max="92" value={value} onChange={(event) => setValue(Number(event.target.value))} />
        </div>
        <div className="comparison-foot"><span>REGALIA / 2025</span><span>MONOCHROME → COLOUR</span></div>
      </div>
    </section>
  );
}
