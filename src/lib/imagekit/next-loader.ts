"use client";

import type { ImageLoaderProps } from "next/image";
import { getImageKitUrl, isImageKitUrl } from "@/lib/imagekit/url";

/**
 * Custom Next.js image loader that routes ImageKit assets straight through
 * ImageKit's CDN (`tr:w-...,q-...,f-auto`) and serves local `/images/...`
 * static assets directly without invoking Vercel's `/_next/image` endpoint.
 */
export default function nextImageLoader({ src, width, quality }: ImageLoaderProps): string {
  const resolvedQuality = quality ?? 80;

  if (isImageKitUrl(src)) {
    return getImageKitUrl(src, {
      width,
      quality: resolvedQuality,
      format: "auto",
    });
  }

  // Include width/quality query params on non-ImageKit paths so Next.js dev validation sees
  // `width` handled without hitting `/_next/image`; static `/images/...` routes ignore the query.
  const [base, hash] = src.split("#");
  const separator = base.includes("?") ? "&" : "?";
  const sized = `${base}${separator}w=${width}&q=${resolvedQuality}`;
  return hash ? `${sized}#${hash}` : sized;
}

