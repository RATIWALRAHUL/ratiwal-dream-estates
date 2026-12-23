/**
 * Single source of truth for track-record figures.
 * The advisor and the firm are the same practice, so every surface
 * (advisor card, About, footer, contact, JSON-LD) must read from here.
 */
export const firmStats = {
  yearsExperience: "8+",
  familiesGuided: "250+",
  sqYardsTransacted: "50,000+",
} as const;

function resolveCanonicalSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (envUrl && !envUrl.includes("localhost")) {
    let clean = envUrl.replace(/\/$/, "");
    if (!clean.startsWith("http")) clean = `https://${clean}`;
    if (clean.includes("ratiwaldreamestates.com") && !clean.includes("www.ratiwaldreamestates.com")) {
      clean = clean.replace("ratiwaldreamestates.com", "www.ratiwaldreamestates.com");
    }
    return clean;
  }
  return "https://www.ratiwaldreamestates.com";
}

export const siteConfig = {
  name: "Ratiwal Dream Estates",
  tagline: "Lifelong Property Consultancy, Built on Trust & Transparency.",
  url: resolveCanonicalSiteUrl(),
  contact: {
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91-9929533436",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91-9929533436",
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "ratiwaldreamrealty@gmail.com",
    // Owner-confirmed office address (2026-12-09). Keep in sync with entity.streetAddress/postalCode.
    address: "Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas (Near Mansarovar Metro Station), Jaipur, Rajasthan 302020",
    // Owner-confirmed: open all seven days (2026-12-09). Keep in sync with JsonLd openingHoursSpecification.
    officeHours: "Mon – Sun, 10:00 AM - 7:00 PM (IST)",
  },
  agent: {
    name: "Suresh Ratiwal",
    legalName: "Suresh Kumawat",
    role: "Senior Property Advisor",
    email: "ratiwaldreamrealty@gmail.com",
    phone: "+91-9929533436",
    displayPhone: "+91 99295 33436",
    rawPhone: "9929533436",
    reraNo: "RAJ/A/2019/983",
    experience: `${firmStats.yearsExperience} Years`,
    clients: firmStats.familiesGuided,
    salesExperience: `${firmStats.sqYardsTransacted} Sq. Yards`,
    salesDetails: `${firmStats.sqYardsTransacted} Sq. Yards Sell Experience`,
    image: "/images/brand/suresh-kumawat.jpg",
  },
  // TODO_OWNER: fill these with VERIFIED values only. Empty values are omitted from
  // the rendered JSON-LD (never output as "" or []). Do not guess.
  entity: {
    // Owner-confirmed profiles (2026-11-29; Google Business Profile 2026-12-23). Add LinkedIn, X and the
    // RERA registration page here once they exist and are verified.
    sameAs: [
      "https://facebook.com/ratiwaldreamestates",
      "https://instagram.com/ratiwaldreamestates",
      "https://youtube.com/@ratiwaldreamestates",
      "https://www.google.com/maps?cid=5076499295147033203",
    ] as string[],
    googleMapsUrl: "https://www.google.com/maps?cid=5076499295147033203", // Google Business Profile
    streetAddress: "Plot No. 6, Shree Vinayak Plaza, Dharam Nagar, Badarwas (Near Mansarovar Metro Station)", // owner-confirmed 2026-12-09
    postalCode: "302020", // owner-confirmed 2026-12-09
    geo: null as { latitude: number; longitude: number } | null, // optional office coordinates
  },
  social: {
    // Owner-confirmed 2026-12-09 (same profiles as entity.sameAs).
    facebook: "https://facebook.com/ratiwaldreamestates",
    instagram: "https://instagram.com/ratiwaldreamestates",
    youtube: "https://youtube.com/@ratiwaldreamestates",
    linkedin: "#",
    twitter: "#",
  },
  ctas: {
    primary: {
      label: "Talk to an Expert",
      href: "/contact",
    },
    secondary: {
      label: "WhatsApp Us",
      href: "#", // Handled by WhatsApp URL helper dynamically
    },
  },
};

export type SiteConfig = typeof siteConfig;
