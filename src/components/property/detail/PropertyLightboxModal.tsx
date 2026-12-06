"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { PropertyVideo } from "@/types/property";

interface PropertyLightboxModalProps {
  isOpen: boolean;
  images: string[];
  imageAlts?: string[];
  /** Shown after the photos; index images.length + n opens video n. */
  videos?: PropertyVideo[];
  currentIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  propertyName: string;
}

export function PropertyLightboxModal({
  isOpen,
  images,
  imageAlts,
  videos,
  currentIndex,
  onClose,
  onSelectIndex,
  propertyName,
}: PropertyLightboxModalProps) {
  const videoList = videos ?? [];
  const total = images.length + videoList.length;
  const video = currentIndex >= images.length ? videoList[currentIndex - images.length] : undefined;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onSelectIndex((currentIndex + 1) % total);
      if (e.key === "ArrowLeft") onSelectIndex((currentIndex - 1 + total) % total);
    },
    [isOpen, currentIndex, total, onClose, onSelectIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo and video gallery for ${propertyName}`}
      className="fixed inset-0 z-50 bg-[#031C2B]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-white z-10">
        <div className="text-xs sm:text-sm font-medium text-[#c5d8e4]">
          <span className="font-bold text-white">{propertyName}</span> — {video ? "Video" : "Photo"} {currentIndex + 1} of {total}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.2)] text-white flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          aria-label="Close gallery"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 flex items-center justify-center my-4">
        {/* Prev Button */}
        {total > 1 && (
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex - 1 + total) % total)}
            className="absolute left-2 sm:left-4 z-20 w-11 h-11 rounded-full bg-[rgba(3,28,43,0.75)] hover:bg-[#0784C8] text-white flex items-center justify-center transition-colors border border-[rgba(255,255,255,0.2)] focus-visible:outline"
            aria-label="Previous item"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="relative w-full max-w-5xl h-full max-h-[75vh]">
          {video ? (
            // key remounts the element per video, so leaving the slide stops playback. preload="none": nothing downloads until Play.
            <video
              key={video.url}
              controls
              playsInline
              preload="none"
              poster={video.posterUrl}
              aria-label={video.altText}
              className="w-full h-full object-contain bg-black rounded-xl"
            >
              <source src={video.url} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={images[currentIndex]}
              alt={imageAlts?.[currentIndex] || `${propertyName} — Photo ${currentIndex + 1}`}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-contain"
              priority
            />
          )}
        </div>

        {/* Next Button */}
        {total > 1 && (
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex + 1) % total)}
            className="absolute right-2 sm:right-4 z-20 w-11 h-11 rounded-full bg-[rgba(3,28,43,0.75)] hover:bg-[#0784C8] text-white flex items-center justify-center transition-colors border border-[rgba(255,255,255,0.2)] focus-visible:outline"
            aria-label="Next item"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {video?.caption && <p className="text-center text-xs text-[#c5d8e4] -mt-2 mb-2 z-10">{video.caption}</p>}

      {/* Bottom Thumbnail Strip */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 z-10">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all ${
                idx === currentIndex ? "ring-2 ring-[#52BDE9] scale-105" : "opacity-60 hover:opacity-100"
              }`}
              aria-label={`Go to photo ${idx + 1}`}
            >
              <Image src={img} alt={`Thumbnail ${idx + 1}`} fill sizes="64px" className="object-cover" />
            </button>
          ))}
          {videoList.map((v, i) => {
            const idx = images.length + i;
            return (
              <button
                key={v.url}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-[#0b2a3c] transition-all ${
                  idx === currentIndex ? "ring-2 ring-[#52BDE9] scale-105" : "opacity-60 hover:opacity-100"
                }`}
                aria-label={`Go to video: ${v.altText}`}
              >
                {v.posterUrl && <Image src={v.posterUrl} alt="" fill sizes="64px" className="object-cover" />}
                <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="w-4 h-4 text-white" fill="currentColor" />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
