import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Ratiwal Dream Estates — Robots & Bot Governance (Option A)
 *
 * - Traditional search indexing (Googlebot, Bingbot, *): ALLOWED (private paths excluded)
 * - AI search & user-triggered retrieval (OAI-SearchBot, ChatGPT-User,
 *   Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User): ALLOWED
 * - AI model pre-training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot,
 *   Applebot-Extended): DISALLOWED — aligned with `ai-train=no` in /llms.txt.
 */

const PRIVATE_DISALLOWED_PATHS = [
  "/admin",
  "/dashboard",
  "/portal",
  "/partner/",
  "/partner$",
  "/kyc",
  "/payments",
  "/preview",
  "/api",
  "/internal",
];

export default function robots(): MetadataRoute.Robots {
  const sitemapUrl = `${siteConfig.url}/sitemap.xml`;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_DISALLOWED_PATHS,
      },
      ...["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Googlebot", "Bingbot"].map(
        (userAgent) => ({
          userAgent,
          allow: "/",
          disallow: PRIVATE_DISALLOWED_PATHS,
        })
      ),
      ...["GPTBot", "ClaudeBot", "Google-Extended", "CCBot", "Applebot-Extended"].map(
        (userAgent) => ({
          userAgent,
          disallow: "/",
        })
      ),
    ],
    sitemap: sitemapUrl,
    host: siteConfig.url,
  };
}
