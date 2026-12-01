import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Web app manifest. Colours are existing brand tokens from globals.css:
 * --ratiwal-blue (#087fc3) and --background (#ffffff). No new colours.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Ratiwal Estates",
    description: siteConfig.tagline,
    start_url: "/",
    display: "standalone",
    theme_color: "#087fc3",
    background_color: "#ffffff",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
