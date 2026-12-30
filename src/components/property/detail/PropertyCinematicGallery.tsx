"use client";

import { useState, ViewTransition } from "react";
import Image from "next/image";
import { PropertyImage } from "../PropertyImage";
import { Images, Maximize2, Play } from "lucide-react";
import type { PropertyVideo } from "@/types/property";
import { PropertyLightboxModal } from "./PropertyLightboxModal";

interface PropertyCinematicGalleryProps {
  images: string[];
  /** Descriptive alt text per image from the media records; falls back to a generic label. */
  imageAlts?: string[];
  /** Videos from the media records; shown as tiles under the photos and played in the lightbox. */
  videos?: PropertyVideo[];
  propertyName: string;
  propertySlug: string;
}

export function PropertyCinematicGallery({ images, imageAlts, videos, propertyName, propertySlug }: PropertyCinematicGalleryProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  if (!images || images.length === 0) {
    return null;
  }

  const validImages = images;

  const openLightbox = (index: number) => {
    setActivePhotoIndex(index);
    setIsLightboxOpen(true);
  };

  const videoList = videos ?? [];
  const leadImage = validImages[0];
  const sideImages = validImages.slice(1, 3);

  return (
    <section aria-label={`Photo Gallery for ${propertyName}`} className="mb-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 rounded-3xl overflow-hidden shadow-[0_12px_36px_rgba(7,26,40,0.08)] bg-[#031C2B]">
        {/* Large Lead Image */}
        <div
          className={`relative overflow-hidden cursor-pointer group ${
            sideImages.length > 0 ? "md:col-span-8 aspect-[16/10] md:aspect-[16/11]" : "md:col-span-12 aspect-[16/9]"
          }`}
          onClick={() => openLightbox(0)}
        >
          <ViewTransition name={`property-${propertySlug}`} share="property-share" default="none">
            <div className="absolute inset-0 overflow-hidden">
              <PropertyImage
                src={leadImage}
                alt={imageAlts?.[0] || `${propertyName} primary photograph`}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 65vw"
                quality={70}
                className="object-cover motion-gallery-image"
              />
            </div>
          </ViewTransition>
          <div className="absolute inset-0 bg-gradient-to-t from-[#031C2B] via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

          <button
            type="button"
            className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(3,28,43,0.85)] hover:bg-[#0773b0] text-white text-xs font-semibold backdrop-blur-md border border-[rgba(255,255,255,0.2)] transition-colors shadow-sm focus-visible:outline"
            aria-label="Enlarge lead photo"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Enlarge</span>
          </button>
        </div>

        {/* Supporting Secondary Images */}
        {sideImages.length > 0 && (
          <div className={`md:col-span-4 grid ${sideImages.length > 1 ? "grid-cols-2" : "grid-cols-1"} md:grid-cols-1 gap-3.5`}>
            {sideImages.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-[16/10] md:aspect-[16/11] overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(idx + 1)}
              >
                <Image
                  src={img}
                  alt={imageAlts?.[idx + 1] || `${propertyName} gallery photograph ${idx + 2}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 35vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031C2B] via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                {idx === sideImages.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openLightbox(0);
                    }}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[rgba(3,28,43,0.9)] hover:bg-[#0773b0] text-white text-[11px] font-bold backdrop-blur-md border border-[rgba(255,255,255,0.2)] transition-colors shadow-sm"
                    aria-label={`View all ${validImages.length} photos`}
                  >
                    <Images className="w-3.5 h-3.5 text-[#52BDE9]" />
                    <span>View All {validImages.length} Photos</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video tiles: same gallery, under the photos. Nothing is downloaded until the visitor presses play. */}
      {videoList.length > 0 && (
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {videoList.map((v, i) => (
            <button
              key={v.url}
              type="button"
              onClick={() => openLightbox(validImages.length + i)}
              className="relative aspect-[16/9] rounded-2xl overflow-hidden group bg-[#031C2B] text-left shadow-[0_8px_24px_rgba(7,26,40,0.08)] focus-visible:outline"
              aria-label={`Play video: ${v.altText}`}
            >
              {v.posterUrl && (
                <Image
                  src={v.posterUrl}
                  alt={v.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-[#031C2B]/80 via-transparent to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[rgba(3,28,43,0.85)] group-hover:bg-[#0773b0] flex items-center justify-center border border-[rgba(255,255,255,0.25)] transition-colors">
                  <Play className="w-5 h-5 text-white" fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-3 left-3 right-3 text-[11px] sm:text-xs font-semibold text-white leading-snug">
                Video · {v.altText}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <PropertyLightboxModal
        isOpen={isLightboxOpen}
        images={validImages}
        imageAlts={imageAlts}
        videos={videoList}
        currentIndex={activePhotoIndex}
        onClose={() => setIsLightboxOpen(false)}
        onSelectIndex={(idx) => setActivePhotoIndex(idx)}
        propertyName={propertyName}
      />
    </section>
  );
}
