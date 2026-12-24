"use client";

import { useEffect, useRef } from "react";

/**
 * Holds its content on screen and turns downward scrolling into a sideways move of the card row (.slide-row).
 * The CSS decides when it applies (.slide-stage is sticky); otherwise the cards are an ordinary grid.
 */
export function SlideScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = ref.current;
    const stage = outer?.querySelector<HTMLElement>(".slide-stage");
    const row = outer?.querySelector<HTMLElement>(".slide-row");
    if (!outer || !stage || !row) return;
    let distance = 0; // how far the row has to move to show its last card
    let top = 0; // where the stage sticks
    let frame = 0;

    const update = () => {
      frame = 0;
      const moved = Math.min(distance, Math.max(0, top - outer.getBoundingClientRect().top));
      row.style.setProperty("--x", `${-moved}px`);
    };
    const measure = () => {
      const style = getComputedStyle(stage);
      const pinned = style.position === "sticky";
      top = parseFloat(style.top) || 0;
      distance = pinned ? Math.max(0, row.offsetWidth - stage.clientWidth) : 0;
      outer.style.height = distance ? `${stage.offsetHeight + distance}px` : "";
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(row);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={ref}>
      <div className="slide-stage">{children}</div>
    </div>
  );
}
