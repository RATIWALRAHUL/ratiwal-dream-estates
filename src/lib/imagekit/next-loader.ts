"use client";

import type { ImageLoaderProps } from "next/image";
import { getImageKitUrl, isImageKitUrl } from "@/lib/imagekit/url";
import siteImages from "@/lib/imagekit/site-images.json";

const SITE_IMAGE_BASE = "https://ik.imagekit.io/ratiwaldreamestate/dreamestate/site";

/**
 * Custom Next.js image loader that routes ImageKit assets straight through
 * ImageKit's CDN (`tr:w-...,q-...,f-auto`). Local `/images/...` photos listed in
 * site-images.json use their ImageKit copy; run scripts/upload-site-images.ts after
 * adding or replacing one. Anything else is served as is, at full size.
 */
export default function nextImageLoader({ src, width, quality }: ImageLoaderProps): string {
  const resolvedQuality = quality ?? 80;

  const uploaded = (siteImages as Record<string, string>)[src];
  const url = uploaded ? `${SITE_IMAGE_BASE}${uploaded}` : src;

  if (isImageKitUrl(url)) {
    return getImageKitUrl(url, {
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

