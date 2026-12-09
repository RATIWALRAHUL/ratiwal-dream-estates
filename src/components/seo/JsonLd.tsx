/**
 * @file JsonLd.tsx
 * @description Safe, type-safe JSON-LD structured data generators and component.
 * Prevents XSS via safe JSON stringification and escaping.
 */

import React from "react";
import { siteConfig } from "@/config/site";

/** Any JSON-serialisable JSON-LD object (or list of them). */
type JsonLdObject = Record<string, unknown>;

interface JsonLdProps {
  data: JsonLdObject | JsonLdObject[];
}

/**
 * Renders an inline script element containing validated JSON-LD schema
 */
export function JsonLd({ data }: JsonLdProps) {
  const jsonString = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}

const baseUrl = siteConfig.url.replace(/\/$/, "");

/**
 * 1. Sitewide RealEstateAgent / Organization Schema
 */
export function getRealEstateAgentSchema() {
  // Only verified URLs: entity.sameAs plus any social link that is not the "#" placeholder.
  const sameAs = Array.from(
    new Set([
      ...siteConfig.entity.sameAs,
      ...[siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.social.youtube, siteConfig.social.linkedin].filter((u) => u && u !== "#"),
    ]),
  );
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "Organization"],
    "@id": `${baseUrl}/#organization`,
    name: siteConfig.name,
    url: baseUrl,
    // Current header logo (square PNG made by scripts/generate-icons.ts). Google reads the site logo from here.
    logo: `${baseUrl}/images/brand/ratiwal-logo-square.png`,
    image: `${baseUrl}/images/brand/og-image.jpg`,
    description: siteConfig.tagline,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    founder: {
      "@type": "Person",
      "@id": `${baseUrl}/#advisor`,
      name: siteConfig.agent.legalName,
      alternateName: siteConfig.agent.name,
      jobTitle: siteConfig.agent.role,
      telephone: siteConfig.agent.phone,
      email: siteConfig.agent.email,
      identifier: siteConfig.agent.reraNo,
      description: `RERA Registered Property Advisor (${siteConfig.agent.reraNo}) with ${siteConfig.agent.experience} experience in Jaipur and Rajasthan real estate.`,
    },
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.entity.streetAddress ? { streetAddress: siteConfig.entity.streetAddress } : {}),
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      ...(siteConfig.entity.postalCode ? { postalCode: siteConfig.entity.postalCode } : {}),
      addressCountry: "IN",
    },
    ...(siteConfig.entity.geo
      ? { geo: { "@type": "GeoCoordinates", latitude: siteConfig.entity.geo.latitude, longitude: siteConfig.entity.geo.longitude } }
      : {}),
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Jaipur, Rajasthan",
      },
      {
        "@type": "AdministrativeArea",
        name: "Rajasthan",
      },
      // Cities with real projects or advisory work (owner-confirmed 2026-12-09).
      { "@type": "City", name: "Ajmer" },
      { "@type": "City", name: "Kishangarh" },
      { "@type": "City", name: "Dholera" },
      { "@type": "City", name: "Bhiwadi" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "City", name: "Panvel" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * 2. Sitewide WebSite Schema
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: siteConfig.name,
    description: siteConfig.tagline,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}

/**
 * 4. Article / Insight Schema
 */
export function getArticleSchema(article: {
  title: string;
  slug: string;
  description?: string;
  publishedAt?: string | Date;
  updatedAt?: string | Date;
  authorName?: string;
  imageUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/insights/${article.slug}`,
    },
    datePublished: article.publishedAt ? new Date(article.publishedAt).toISOString() : new Date().toISOString(),
    dateModified: article.updatedAt ? new Date(article.updatedAt).toISOString() : new Date().toISOString(),
    author: {
      "@type": "Person",
      name: article.authorName || "Ratiwal Dream Estates Editorial Desk",
    },
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    image: article.imageUrl ? [article.imageUrl] : [`${baseUrl}/images/brand/og-image.jpg`],
  };
}

/**
 * 5. BreadcrumbList Schema
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

/**
 * 6. FAQPage Schema
 */
export function getFaqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
