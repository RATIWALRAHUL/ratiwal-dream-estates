import type { Metadata } from "next";
import { Source_Serif_4, Public_Sans, JetBrains_Mono, Playfair_Display, Alex_Brush } from "next/font/google";
import { getMetadata } from "@/lib/seo";
import { JsonLd, getRealEstateAgentSchema, getWebSiteSchema } from "@/components/seo/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ConversionTracker } from "@/components/analytics/ConversionTracker";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

// Headings: Source Serif 4, an editorial text serif with a sturdy, architectural look. Replaces Fraunces and
// Instrument Serif. `--font-instrument` is kept as a name in globals.css and points at this same font.
const headingSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700", "800"],
  display: "swap",
  preload: false,
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  variable: "--font-signature",
  weight: ["400"],
  display: "swap",
  preload: false,
});

// Body: Public Sans, a plain institutional sans that stays legible in long RERA and legal text.
// Replaces Plus Jakarta Sans.
const bodySans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

// Root defaults carry no canonical: every public route sets its own via
// getMetadata({ slug }), and private/404 routes must not inherit the homepage URL.
export const metadata: Metadata = getMetadata({ omitCanonical: true, omitRobots: true });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // One sitewide JSON-LD block: a single @graph (the nodes already reference each other by @id)
  // instead of two standalone objects that each repeat @context.
  const sitewideSchema = {
    "@context": "https://schema.org",
    "@graph": [getRealEstateAgentSchema(), getWebSiteSchema()].map((node) => {
      const { "@context": ctx, ...rest } = node;
      void ctx;
      return rest;
    }),
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${headingSerif.variable} ${playfair.variable} ${alexBrush.variable} ${bodySans.variable} ${mono.variable} scroll-smooth`}
    >
      <head>
        <JsonLd data={sitewideSchema} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full bg-white text-text-main flex flex-col font-body antialiased selection:bg-[#087fc3] selection:text-white"
      >
        {children}
        <Analytics />
        <GoogleAnalytics />
        <ConversionTracker />
      </body>
    </html>
  );
}
