"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Smooth desktop wheel input; touch and reduced-motion users keep native scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroller: Lenis | null = null;

    const sync = () => {
      if (desktop.matches && !reduce.matches) {
        if (!scroller) {
          scroller = new Lenis({
            autoRaf: true,
            smoothWheel: true,
            lerp: 0.12,
            anchors: true,
            prevent: (node) => Boolean(node.closest('[role="dialog"], [data-lenis-prevent]')),
          });
        }
      } else if (scroller) {
        scroller.destroy();
        scroller = null;
      }
    };

    sync();
    desktop.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
      scroller?.destroy();
    };
  }, []);

  return null;
}
