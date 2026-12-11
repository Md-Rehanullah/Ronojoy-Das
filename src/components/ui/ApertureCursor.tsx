"use client";

import { useEffect, useRef } from "react";

export function ApertureCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    const node = cursor.current;
    if (!node) return;
    let frame = 0;
    let x = -100;
    let y = -100;
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        node.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        frame = 0;
      });
    };
    const onEnter = (event: Event) => {
      const target = event.target as HTMLElement | null;
      node.dataset.active = target?.closest("a,button,[data-cursor]") ? "true" : "false";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", onEnter, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", onEnter);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={cursor} className="aperture-cursor" aria-hidden="true"><i /><i /><i /><i /></div>;
}
