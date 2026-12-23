"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { getBlurPlaceholderUrl, isImageKitUrl } from "@/lib/imagekit/url";

export function PropertyImage({ src, alt, onLoad, onError, ...props }: ImageProps & { src: string }) {
  const [settledSrc, setSettledSrc] = useState<string>();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onErrorRef = useRef(onError);
  const blurDataURL = isImageKitUrl(src) ? getBlurPlaceholderUrl(src) : undefined;
  // A preloaded image is the page's main photo: paint it straight away instead of waiting for JavaScript to fade it in.
  const fadeIn = !props.preload;

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  // Cached or SSR-preloaded images can complete before React attaches onLoad;
  // settle them on mount so `.motion-image` does not remain at opacity 0.
  useEffect(() => {
    const el = imgRef.current;
    if (!el?.complete) return;
    const frame = requestAnimationFrame(() => {
      if (el.naturalWidth === 0) {
        onErrorRef.current?.({ currentTarget: el } as React.SyntheticEvent<HTMLImageElement>);
      }
      setSettledSrc(src);
    });
    return () => cancelAnimationFrame(frame);
  }, [src]);

  return (
    <>
      <Image
        {...props}
        ref={imgRef}
        alt={alt}
        className={`${props.className ?? ""}${fadeIn ? ` motion-image${settledSrc === src ? " is-loaded" : ""}` : ""}`}
        src={src}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        onLoad={(event) => {
          setSettledSrc(src);
          onLoad?.(event);
        }}
        onError={(event) => {
          setSettledSrc(src);
          onError?.(event);
        }}
      />
      {fadeIn && blurDataURL && (
        <span
          aria-hidden="true"
          className={`motion-image-placeholder ${settledSrc === src ? "is-loaded" : ""}`}
          style={{ backgroundImage: `url("${blurDataURL}")` }}
        />
      )}
    </>
  );
}
