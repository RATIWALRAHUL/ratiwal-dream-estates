"use client";

import { Fragment, useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/** Hides the element (data-reveal-pending / data-parts-pending) until it scrolls into view, once. Without JavaScript nothing is ever hidden. */
function useReveal(ref: React.RefObject<HTMLElement | null>) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion || typeof IntersectionObserver === "undefined") return;
    if (node.classList.contains("is-visible")) return;

    // Separate attributes, so hiding a plain block does not make the browser restyle everything inside it.
    const pending = node.matches(".reveal-stagger, .word-heading") ? "partsPending" : "revealPending";
    let hidden = false;
    // The observer supplies the position: reading it here would force a page layout for every block.
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      // rootBounds is 90% of the screen height (rootMargin below).
      const onScreen = entry.boundingClientRect.top < (entry.rootBounds?.height ?? Infinity) / 0.9;
      if (hidden ? entry.isIntersecting : onScreen) {
        node.classList.add("is-visible");
        observer.disconnect();
        return;
      }
      if (hidden) return;
      hidden = true;
      if (node.classList.contains("reveal-stagger")) {
        Array.from(node.children).forEach((child, index) => {
          if (child instanceof HTMLElement) child.style.setProperty("--i", String(index));
        });
      }
      node.dataset[pending] = "";
    }, { rootMargin: "0px 0px -10% 0px" });

    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset[pending];
    };
  }, [ref, reduceMotion]);
}

export function Reveal({ children, className = "", delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/**
 * Section heading whose words rise one after the other. `lines` break from 640px up and run on below that.
 * The words stay ordinary text with ordinary spaces, so search engines and screen readers get the same heading.
 */
export function WordHeading({ id, lines, className = "" }: { id: string; lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useReveal(ref);
  let index = 0;

  return (
    <h2 ref={ref} id={id} className={`word-heading ${className}`}>
      {lines.map((line, l) => (
        <Fragment key={line}>
          {l > 0 && <br className="hidden sm:inline" />}
          {line.split(" ").map((word, w) => (
            <Fragment key={w}>
              {(l > 0 || w > 0) && " "}
              <span className="word">
                <span style={{ "--i": index++ } as React.CSSProperties}>{word}</span>
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </h2>
  );
}
