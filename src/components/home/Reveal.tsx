"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function Reveal({ children, className = "", delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion || typeof IntersectionObserver === "undefined") return;
    if (node.classList.contains("is-visible")) return;
    if (node.getBoundingClientRect().top < window.innerHeight) {
      node.classList.add("is-visible");
      return;
    }

    if (node.classList.contains("reveal-stagger")) {
      Array.from(node.children).forEach((child, index) => {
        if (child instanceof HTMLElement) child.style.setProperty("--i", String(index));
      });
    }
    node.dataset.revealPending = "";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("is-visible");
      observer.disconnect();
    }, { rootMargin: "0px 0px -10% 0px" });

    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.revealPending;
    };
  }, [reduceMotion]);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
