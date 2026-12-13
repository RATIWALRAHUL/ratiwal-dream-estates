"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { getBlurPlaceholderUrl, isImageKitUrl } from "@/lib/imagekit/url";

export function PropertyImage({ src, alt, onLoad, onError, ...props }: ImageProps & { src: string }) {
  const [settledSrc, setSettledSrc] = useState<string>();
  const blurDataURL = isImageKitUrl(src) ? getBlurPlaceholderUrl(src) : undefined;

  return (
    <>
      <Image
        {...props}
        alt={alt}
        className={`${props.className ?? ""} motion-image${settledSrc === src ? " is-loaded" : ""}`}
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
      {blurDataURL && (
        <span
          aria-hidden="true"
          className={`motion-image-placeholder ${settledSrc === src ? "is-loaded" : ""}`}
          style={{ backgroundImage: `url("${blurDataURL}")` }}
        />
      )}
    </>
  );
}
