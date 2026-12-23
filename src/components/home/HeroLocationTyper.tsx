"use client";

import { useEffect, useMemo, useState } from "react";

const START_DELAY_MS = 2000; // First location stays visible on initial paint before cycling through all markets
const TYPE_MS = 85;
const DELETE_MS = 45;
const HOLD_MS = 1800;
const GAP_MS = 250;

/**
 * Types the location at the end of the home headline, deleting and retyping it so every published location
 * takes a turn (Jaipur, Ajmer, Bhiwadi, Kishangarh, Navi Mumbai, Panvel, Dholera, ...) in a continuous loop.
 * Visitors who prefer reduced motion see the first location statically.
 */
export function HeroLocationTyper({ locations }: { locations: string[] }) {
  const names = useMemo(() => (locations.length > 0 ? locations : ["Jaipur"]), [locations]);
  const [text, setText] = useState(names[0]);

  useEffect(() => {
    if (names.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let length = names[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (deleting) {
        length -= 1;
        setText(names[index].slice(0, Math.max(length, 0)));
        if (length <= 0) {
          deleting = false;
          index = (index + 1) % names.length;
          timer = setTimeout(tick, GAP_MS);
          return;
        }
        timer = setTimeout(tick, DELETE_MS);
      } else {
        length += 1;
        setText(names[index].slice(0, length));
        if (length >= names[index].length) {
          deleting = true;
          timer = setTimeout(tick, HOLD_MS);
          return;
        }
        timer = setTimeout(tick, TYPE_MS);
      }
    };

    timer = setTimeout(tick, START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [names]);

  return (
    <>
      {text}.
      <span className="hero-dots" aria-hidden="true">
        <span />
        <span />
      </span>
    </>
  );
}
