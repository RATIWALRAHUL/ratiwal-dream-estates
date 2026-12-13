"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function CountUp({ end, duration = 1200, suffix = "", decimals = 0 }: {
  end: number;
  duration?: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const finalValue = end.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion || typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();

      function tick(now: number) {
        if (!node) return;
        const progress = Math.min((now - start) / duration, 1);
        const value = end * (1 - (1 - progress) ** 3);
        node.textContent = value.toLocaleString("en-IN", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
        if (progress < 1) frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = finalValue;
    };
  }, [end, duration, decimals, finalValue, reduceMotion]);

  return (
    <span className="motion-count">
      <span aria-hidden="true" className="motion-count-size">{finalValue}{suffix}</span>
      <span aria-hidden="true"><span ref={ref}>{finalValue}</span>{suffix}</span>
      <span className="sr-only">{finalValue}{suffix}</span>
    </span>
  );
}
