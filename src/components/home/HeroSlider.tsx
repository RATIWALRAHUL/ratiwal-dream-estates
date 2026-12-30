"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { HeroLocationTyper } from "./HeroLocationTyper";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { heroPhotos } from "@/config/hero";

const AUTO_PLAY_INTERVAL = 6000;
const INITIAL_SLIDE_INDEX = 0;
const DRONE_PATHS = 4; // .slide-drone-1 to .slide-drone-4 in globals.css

export function HeroSlider({ locations = ["Jaipur"] }: { locations?: string[] }) {
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(INITIAL_SLIDE_INDEX);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [pageLoaded, setPageLoaded] = useState(false);
  const nextIndex = (currentIndex + 1) % heroPhotos.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // The other slides overlap the first, so loading="lazy" would still fetch them all up front.
  // Instead, once the page has loaded, only the next slide is fetched ahead of its turn.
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
      return (current + 1) % heroPhotos.length;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((current) => {
      setPrevIndex(current);
      return (current - 1 + heroPhotos.length) % heroPhotos.length;
    });
  }, []);

  const goToSlide = (index: number) => {
    if (index !== currentIndex) {
      changeSlide(index);
    }
  };

  useEffect(() => {
    if (reduceMotion || heroPhotos.length < 2) {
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
        {heroPhotos.map((slide, index) => {
          const isActive = index === currentIndex;
          const isExiting = index === prevIndex && !isActive;
          return (
            <div
              key={slide.image}
              className={`hero-slide-item slide-drone-${(index % DRONE_PATHS) + 1} ${
                isActive ? "active" : isExiting ? "exiting" : ""
              }`}
            >
              <div className="hero-drone-zoom-layer">
                {(index === INITIAL_SLIDE_INDEX || isActive || isExiting || (pageLoaded && index === nextIndex)) && (
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    preload={index === INITIAL_SLIDE_INDEX}
                    fetchPriority={index === INITIAL_SLIDE_INDEX ? "high" : undefined}
                    // Phones crop this wide photo to a tall frame, so it needs more than the screen width.
                    sizes="(max-width: 767px) 140vw, 100vw"
                    // Sits under a dark overlay, so the lower quality is not visible.
                    quality={60}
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
        {heroPhotos.length > 1 && (
          <div className="hero-bottom-bar">
            <div className="hero-slide-dots" role="tablist" aria-label="Select slide">
              {heroPhotos.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.image}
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
        )}
      </div>
    </section>
  );
}
