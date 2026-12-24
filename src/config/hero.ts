export interface HeroPhoto {
  /** File in /public (use WebP or JPG, about 1920 x 1080 or larger). */
  image: string;
  /** What the photo shows, for screen readers and search engines. */
  alt: string;
  /** Short name used by the slide buttons. */
  title: string;
}

/**
 * Photos behind the home page headline. The first one is shown first.
 * With a single photo the slide buttons and the auto-play disappear.
 */
export const heroPhotos: HeroPhoto[] = [
  {
    image: "/images/hero/hero-heritage-park.jpg",
    alt: "Royal heritage gazebos, botanical gardens and landscaped paved pathways at Riyasat Heritage Extension, Chaksu",
    title: "Heritage Enclaves",
  },
  {
    image: "/images/hero/hero-plotted-layout.jpg",
    alt: "JDA approved demarcated residential plots with paved curb and sector signage at Riyasat Paradise II",
    title: "Approved Plotted Layouts",
  },
  {
    image: "/images/hero/hero-divine-enclave.jpg",
    alt: "Neelkanth Nagar monumental gated entrance with Trishul emblem, palm boulevards and secure community living",
    title: "Divine Gated Living",
  },
  {
    image: "/images/hero/hero-happy-business-park-gate.webp",
    alt: "Architectural render of the stone-pillared entrance gate at Happy Business Park, Gagwana, Ajmer",
    title: "Business Park Entrance",
  },
];
