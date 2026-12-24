"use client";

import { useEffect, useRef } from "react";

/** Sets --q (0 to 1) on each stacked card: how far the next card has moved over it. The CSS turns it into size and shade. */
export function DeckScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;
    const cards = Array.from(deck.querySelectorAll<HTMLElement>(".deck-card"));
    if (cards.length < 2) return;
    let stacked = false;
    let start = 0; // scroll position at which the first card sticks
    let step = 1; // scroll distance from one card to the next
    let frame = 0;

    const update = () => {
      frame = 0;
      cards.forEach((card, i) => {
        const q = stacked && i < cards.length - 1 ? Math.min(1, Math.max(0, (window.scrollY - start - i * step) / step)) : 0;
        card.style.setProperty("--q", q.toFixed(3));
      });
    };
    const measure = () => {
      const style = getComputedStyle(cards[0]);
      stacked = style.position === "sticky";
      start = deck.getBoundingClientRect().top + window.scrollY - (parseFloat(style.top) || 0);
      step = cards[0].offsetHeight + (parseFloat(style.marginBottom) || 0);
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Keyboard users: a link on a covered card brings that card to the front.
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const i = cards.findIndex((card) => card.contains(target));
      if (stacked && i >= 0 && target.matches(":focus-visible")) window.scrollTo({ top: start + i * step, behavior: "instant" });
    };

    const observer = new ResizeObserver(measure); // also fires when content above the deck changes height
    observer.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    deck.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      deck.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={ref} className="deck">
      {children}
    </div>
  );
}
