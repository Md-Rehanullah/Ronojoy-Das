"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollReveals() {
  useEffect(() => {
    const canvasObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle("is-drafting", entry.isIntersecting);
    }), { threshold: 0.06 });
    const observed = new WeakSet<Element>();
    const watchCanvas = (root: ParentNode) => {
      if (root instanceof Element && root.matches("[data-canvas]") && !observed.has(root)) {
        observed.add(root);
        canvasObserver.observe(root);
      }
      root.querySelectorAll<HTMLElement>("[data-canvas]").forEach((element) => {
        if (!observed.has(element)) {
          observed.add(element);
          canvasObserver.observe(element);
        }
      });
    };
    watchCanvas(document);
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
      if (node instanceof HTMLElement) watchCanvas(node);
    })));
    const main = document.querySelector("main");
    if (main) mutations.observe(main, { childList: true, subtree: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => { canvasObserver.disconnect(); mutations.disconnect(); };
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element, index) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 30, rotateX: 2, transformPerspective: 800 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            delay: (index % 4) * 0.055,
            ease: "power3.out",
            clearProps: "transformPerspective",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });
    });

    return () => { context.revert(); canvasObserver.disconnect(); mutations.disconnect(); };
  }, []);

  return null;
}
