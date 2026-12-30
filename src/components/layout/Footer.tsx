"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONSENT_REOPEN_EVENT } from "@/lib/consent";
import {
  ArrowRight,
  ArrowUp,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig, firmStats } from "@/config/site";
import { navigationConfig } from "@/config/navigation";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { useLocations, type PublicLocation } from "@/lib/hooks/useLocations";
import { NEWSLETTER_CONSENT_TEXT } from "@/lib/newsletter-consent";

// Clean custom social SVGs
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function YoutubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export default function Footer({ initialLocations }: { initialLocations?: PublicLocation[] } = {}) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const { locations: dbLocations } = useLocations(initialLocations);

  // Success is shown only when the server confirms the address was saved.
  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail || newsletterStatus === "submitting") return;
    const honeypot = (new FormData(e.currentTarget).get("website") as string) || "";
    setNewsletterStatus("submitting");
    setNewsletterMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: newsletterEmail,
          source: "FOOTER",
          landingPath: typeof window !== "undefined" ? window.location.pathname : undefined,
          _honeypot: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "We could not save your subscription.");
      setNewsletterMessage(data.message || "Thank you for subscribing.");
      setNewsletterStatus("success");
      setNewsletterEmail("");
    } catch (err) {
      setNewsletterMessage(
        err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError)
          ? err.message
          : "We could not save your subscription. Please try again in a moment."
      );
      setNewsletterStatus("error");
    }
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const whatsappUrl = generateWhatsAppUrl({ type: "general" });

  const trustHighlights = [
    {
      icon: ShieldCheck,
      title: "Structured Document Review",
      desc: "Title chain, sanctions & revenue extract checks before booking",
    },
    {
      icon: Building2,
      title: "Direct Landowner Pricing",
      desc: "Clear valuations with zero hidden markups",
    },
    {
      icon: MapPin,
      title: "Prime Growth Corridors",
      desc: "Covered corridors across Rajasthan & Gujarat",
    },
    {
      icon: CheckCircle2,
      title: `${firmStats.yearsExperience} Years of Trust`,
      desc: `${firmStats.familiesGuided} families & investors guided`,
    },
  ];

  return (
    <footer className="site-ui w-full bg-white border-t border-slate-200/90 text-slate-700 relative z-10" aria-label="Site footer">
      {/* Top Trust & Value Strip */}
      <div className="border-b border-slate-100 bg-slate-50/70">
        <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1300px] mx-auto px-0 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/70 shadow-xs hover:border-[#0773b0]/40 hover:shadow-sm transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#0773b0] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0773b0] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1300px] mx-auto px-0 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand & Overview (4 cols on lg) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block" aria-label="Ratiwal Dream Estates home">
                <Image
                  src="/images/brand/ratiwal-logo.svg"
                  alt="Ratiwal Dream Estates"
                  width={210}
                  height={84}
                  className="h-12 sm:h-14 w-auto object-contain"
                  priority={false}
                />
              </Link>

              <p className="mt-4 text-sm text-slate-600 leading-relaxed max-w-sm">
                {siteConfig.tagline} We guide home-seekers and investors to acquire legally verified land assets across Jaipur and Maharashtra with complete transactional visibility.
              </p>

              {/* RERA / Transparency pill badge */}
              <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-xs font-semibold text-[#0a6ba3]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0773b0]" />
                <span>Verified Land Consultancy • Jaipur & Mumbai</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="mt-6 pt-6 border-t border-slate-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-3">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {siteConfig.social.instagram !== "#" && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Ratiwal Dream Estates on Instagram"
                    className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-[#0773b0] hover:text-white hover:border-[#0773b0] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
                {siteConfig.social.facebook !== "#" && (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Ratiwal Dream Estates on Facebook"
                    className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-[#0773b0] hover:text-white hover:border-[#0773b0] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                )}
                {siteConfig.social.youtube !== "#" && (
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Watch Ratiwal Dream Estates on YouTube"
                    className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-[#0773b0] hover:text-white hover:border-[#0773b0] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                  </a>
                )}
                {siteConfig.social.linkedin !== "#" && (
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with Ratiwal Dream Estates on LinkedIn"
                    className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-[#0773b0] hover:text-white hover:border-[#0773b0] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Ratiwal Dream Estates on WhatsApp"
                  className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-[#25d366] hover:text-white hover:border-[#25d366] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Official Website"
                  className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-[#0773b0] hover:text-white hover:border-[#0773b0] transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Company Navigation (2 cols on lg) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0773b0]"></span>
              Company
            </h3>
            <ul className="space-y-1 text-sm">
              {navigationConfig.footerNav.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200"
                  >
                    <span className="text-slate-300">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/investment"
                  className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200"
                >
                  <span className="text-slate-300">›</span>
                  Investment Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200"
                >
                  <span className="text-slate-300">›</span>
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Properties & Locations (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0773b0]"></span>
              Locations & Plots
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link
                  href="/properties"
                  className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200 group"
                >
                  <span className="text-slate-300 group-hover:text-[#0773b0]">›</span>
                  <span>All Properties</span>
                </Link>
              </li>
              {dbLocations && dbLocations.length > 0 ? (
                dbLocations.map((loc) => (
                  <li key={loc.id || loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200 group"
                    >
                      <span className="text-slate-300 group-hover:text-[#0773b0]">›</span>
                      <span>{loc.name}</span>
                    </Link>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <Link
                      href="/locations/jaipur"
                      className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200 group"
                    >
                      <span className="text-slate-300 group-hover:text-[#0773b0]">›</span>
                      <span>Jaipur Growth Corridors</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/locations/navi-mumbai"
                      className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200 group"
                    >
                      <span className="text-slate-300 group-hover:text-[#0773b0]">›</span>
                      <span>Navi Mumbai & Panvel</span>
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link
                  href="/locations"
                  className="text-slate-600 hover:text-[#0773b0] hover:translate-x-1 inline-flex min-h-7 items-center gap-1.5 transition-all duration-200 font-medium text-[#0773b0]"
                >
                  <span className="text-[#0773b0]">→</span>
                  View All Verified Listings
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office (3 cols on lg) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0773b0]"></span>
              Direct Reach
            </h3>
            
            <div className="space-y-3.5 text-sm">
              {/* Phone card */}
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-sky-50/70 hover:border-sky-200 transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white text-[#0773b0] shadow-2xs flex items-center justify-center flex-shrink-0 group-hover:bg-[#0773b0] group-hover:text-white transition-colors duration-200">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-medium text-slate-500 block">
                    Direct Advisory Line
                  </span>
                  <span className="font-semibold text-slate-900 text-sm group-hover:text-[#0773b0] transition-colors">
                    {siteConfig.contact.phone}
                  </span>
                </div>
              </a>

              {/* Email card */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-sky-50/70 hover:border-sky-200 transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white text-[#0773b0] shadow-2xs flex items-center justify-center flex-shrink-0 group-hover:bg-[#0773b0] group-hover:text-white transition-colors duration-200">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="overflow-hidden min-w-0">
                  <span className="text-xs font-medium text-slate-500 block">
                    Inquiries & Proposals
                  </span>
                  <span className="font-semibold text-slate-900 text-xs break-all block group-hover:text-[#0773b0] transition-colors">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </a>

              {/* Location & Hours */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="flex items-start gap-2.5 text-xs text-slate-600">
                  <MapPin className="w-4 h-4 text-[#0773b0] flex-shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.address}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-500 pt-1.5 border-t border-slate-200/60">
                  <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>{siteConfig.contact.officeHours}</span>
                </div>
              </div>

              {/* WhatsApp Quick CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#25d366] hover:bg-[#20ba59] text-[#031C2B] text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-all duration-200 hover:shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with Advisor on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter / Property Alerts Inline Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
          <div className="lg:max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0773b0] mb-1">
              <Mail className="w-3.5 h-3.5" />
              <span>Property Opportunities Newsletter</span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-slate-900">
              Get notified on new verified plots & market analyses
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Receive curated plotted land listings and corridor infrastructure updates.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="w-full lg:w-auto flex-shrink-0">
            {newsletterStatus === "success" ? (
              <div role="status" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium max-w-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{newsletterMessage}</span>
              </div>
            ) : (
              <div className="lg:max-w-md w-full space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="px-4 py-2.5 text-xs bg-white border border-[#0773b0] rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0773b0] shadow-none transition-all min-w-[240px] sm:flex-1"
                  />
                  {/* Honeypot: hidden from people, filled in by bots */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <button
                    type="submit"
                    disabled={newsletterStatus === "submitting"}
                    className="px-5 py-2.5 bg-[#0773b0] hover:bg-[#0a6ba3] disabled:opacity-60 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md cursor-pointer flex-shrink-0"
                  >
                    <span>{newsletterStatus === "submitting" ? "Subscribing…" : "Subscribe"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {newsletterStatus === "error" && (
                  <p role="alert" className="text-xs text-red-700">{newsletterMessage}</p>
                )}
                <p className="text-(length:--fs-label) leading-snug text-slate-500">
                  {NEWSLETTER_CONSENT_TEXT}{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#0773b0]">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Copyright & Legal Links */}
      <div className="border-t border-slate-200/90 bg-slate-50/90 py-6">
        <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1300px] mx-auto px-0 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <span className="hidden sm:inline text-slate-300">•</span>
            <p className="text-slate-400 text-xs">
              Lifelong Property Consultancy & Land Advisory
            </p>
          </div>

          <div className="flex items-center flex-wrap justify-center gap-x-5 gap-y-2 text-xs">
            {navigationConfig.footerNav.support.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-500 inline-flex min-h-8 items-center hover:text-[#0773b0] transition-colors focus-visible:outline focus-visible:ring-1 focus-visible:ring-[#0773b0] rounded px-1"
              >
                {link.label}
              </Link>
            ))}
            {/* A plain <a>, not <Link>: /sitemap.xml is an XML file, not a page. <Link> prefetches it as a page
                (/sitemap.xml?_rsc=...), which returns 404 and logs a console error on every page view. */}
            <a
              href="/sitemap.xml"
              className="text-slate-500 inline-flex min-h-8 items-center hover:text-[#0773b0] transition-colors focus-visible:outline focus-visible:ring-1 focus-visible:ring-[#0773b0] rounded px-1"
            >
              Sitemap
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(CONSENT_REOPEN_EVENT))}
              className="text-slate-500 inline-flex min-h-8 items-center hover:text-[#0773b0] transition-colors focus-visible:outline focus-visible:ring-1 focus-visible:ring-[#0773b0] rounded px-1 cursor-pointer"
            >
              Cookie settings
            </button>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              type="button"
              className="ml-2 inline-flex items-center gap-1 text-slate-600 hover:text-[#0773b0] transition-colors font-medium cursor-pointer"
              aria-label="Scroll back to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
