"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { HeroLocationTyper } from "./HeroLocationTyper";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export interface HeroSlide {
  id: number;
  image: string;
  alt: string;
  title: string;
  location: string;
  headlineHighlight: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/hero/hero-happy-business-park-gate.webp",
    alt: "Architectural render of the stone-pillared entrance gate at Happy Business Park, Gagwana, Ajmer",
    title: "Business Park Entrance",
    location: "Happy Business Park, Gagwana, Ajmer",
    headlineHighlight: "future begins.",
  },
  {
    id: 2,
    image: "/images/hero/hero-heritage-park.jpg",
    alt: "Royal heritage gazebos, botanical gardens and landscaped paved pathways at Riyasat Heritage Extension, Chaksu",
    title: "Heritage Enclaves",
    location: "Chaksu Urban Masterplan, Jaipur",
    headlineHighlight: "legacy grows.",
  },
  {
    id: 3,
    image: "/images/hero/hero-plotted-layout.jpg",
    alt: "JDA approved demarcated residential plots with paved curb and sector signage at Riyasat Paradise II",
    title: "Approved Plotted Layouts",
    location: "Jaipur Ring Road Expressway",
    headlineHighlight: "dreams settle.",
  },
  {
    id: 4,
    image: "/images/hero/hero-divine-enclave.jpg",
    alt: "Neelkanth Nagar monumental gated entrance with Trishul emblem, palm boulevards and secure community living",
    title: "Divine Gated Living",
    location: "Chaksu Highway Corridor, Jaipur",
    headlineHighlight: "families gather.",
  },
];

const AUTO_PLAY_INTERVAL = 6000;
const INITIAL_SLIDE_INDEX = 1;

export function HeroSlider({ locations = ["Jaipur"] }: { locations?: string[] }) {
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(INITIAL_SLIDE_INDEX);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [pageLoaded, setPageLoaded] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // The other slides overlap the first, so loading="lazy" would still fetch them all up front.
  useEffect(() => {
    const markLoaded = () => setPageLoaded(true);
    if (document.readyState === "complete") {
      const frame = requestAnimationFrame(markLoaded);
      return () => cancelAnimationFrame(frame);
    }
    window.addEventListener("load", markLoaded, { once: true });
    return () => window.removeEventListener("load", markLoaded);
  }, []);

  const changeSlide = useCallback((newIndex: number) => {
    setCurrentIndex((current) => {
      setPrevIndex(current);
      return newIndex;
    });
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((current) => {
      setPrevIndex(current);
      return (current + 1) % HERO_SLIDES.length;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((current) => {
      setPrevIndex(current);
      return (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    });
  }, []);

  const goToSlide = (index: number) => {
    if (index !== currentIndex) {
      changeSlide(index);
    }
  };

  useEffect(() => {
    if (reduceMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, AUTO_PLAY_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide, reduceMotion]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    setTouchStartX(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <section
      className="hero-slider-section"
      aria-label="Featured Properties Showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Image Carousel Layers with Continuous Drone View Camera Paths */}
      <div className="hero-backdrop-container" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          const isExiting = index === prevIndex && !isActive;
          return (
            <div
              key={slide.id}
              className={`hero-slide-item slide-drone-${index + 1} ${
                isActive ? "active" : isExiting ? "exiting" : ""
              }`}
            >
              <div className="hero-drone-zoom-layer">
                {(index === INITIAL_SLIDE_INDEX || isActive || pageLoaded) && (
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    preload={index === INITIAL_SLIDE_INDEX}
                    fetchPriority={index === INITIAL_SLIDE_INDEX ? "high" : undefined}
                    // Phones crop this wide photo to a tall frame, so it needs more than the screen width.
                    sizes="(max-width: 767px) 140vw, 100vw"
                    className="hero-slide-image"
                  />
                )}
              </div>
            </div>
          );
        })}

        {/* Directional Cinematic Vignette & Readability Gradient */}
        <div className="hero-overlay-scrim" />
        <div className="hero-overlay-top" />
        <div className="hero-overlay-bottom" />
      </div>

      {/* Main Foreground Container */}
      <div className="hero-foreground-shell">
        <div className="hero-grid-layout">
          {/* Left Column: Editorial Hero Copy */}
          <div className="hero-left-content">
            {/* Main Headline */}
            <h1
              id="home-hero-title"
              className="hero-main-title"
              aria-label={`Trusted Real Estate Consultant & Verified Plots in ${locations[0] ?? "Jaipur"}.`}
            >
              Trusted Real Estate Consultant
              <br className="hidden md:inline" />{" "}
              &amp; Verified Plots in <HeroLocationTyper locations={locations} />
            </h1>

            {/* Subtitle */}
            <p className="hero-main-desc">
              Explore residential and commercial plotted developments with structured document checks, planning sanction review, and escorted site visits.
            </p>

            {/* Action Buttons */}
            <div className="hero-cta-group">
              <MagneticButton strength={8} className="flex-1 sm:flex-initial min-w-0">
                <Link href="/properties" className="button-primary hero-btn-main">
                  <span>Explore <span className="hidden sm:inline">All </span>Properties</span>
                </Link>
              </MagneticButton>
              <MagneticButton strength={8} className="flex-1 sm:flex-initial min-w-0">
                <Link href="/contact" className="button-ghost hero-btn-secondary">
                  <span>Talk to an expert</span>
                </Link>
              </MagneticButton>
            </div>

            {/* Trust Checklist Row */}
            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <span>Verified Land</span>
              </div>
              <span className="hero-trust-sep" />
              <div className="hero-trust-item">
                <span>Clear Documentation</span>
              </div>
              <span className="hero-trust-sep" />
              <div className="hero-trust-item">
                <span>Local Expertise</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Right Simple Slide Indicator Dots */}
        <div className="hero-bottom-bar">
          <div className="hero-slide-dots" role="tablist" aria-label="Select slide">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                  className={`hero-slide-dot ${isActive ? "active" : ""}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
