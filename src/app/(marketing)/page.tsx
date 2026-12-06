import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, Clock3, FileCheck2, MapPin, Quote, ShieldCheck, Star } from "lucide-react";
import { getMetadata } from "@/lib/seo";
import { firmStats } from "@/config/site";
import { getAllProperties } from "@/lib/data/properties";
import { getAllLocations } from "@/lib/data/locations";
import { summarizeLocations } from "@/lib/utils/listing-summary";
import { homeCopy } from "@/lib/seo-copy";
import { testimonials } from "@/data/testimonials";
import { PropertyCard } from "@/components/property/PropertyCard";
import { HomeSearch } from "@/components/home/HomeSearch";
import { HeroSlider } from "@/components/home/HeroSlider";
import { PropertyAdvisorSection } from "@/components/home/PropertyAdvisorSection";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { HOME_FAQS } from "@/data/home-faqs";
import { JsonLd, getFaqPageSchema } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/home/Reveal";
import { CountUp } from "@/components/home/CountUp";
import { MagneticButton } from "@/components/home/MagneticButton";

// ISR: the page has no per-request data. On-demand revalidation (revalidatePath("/"))
// is triggered from property.actions.ts when a property changes.
export const revalidate = 60;

// Title/description are built from the saved Location records (MongoDB) that have at least one
// listed property, main market first. A location with no listings (e.g. Navi Mumbai, Panvel) is not
// advertised in the homepage title until it has inventory.
export async function generateMetadata() {
  const [locations, properties] = await Promise.all([getAllLocations(), getAllProperties()]);
  const listed = new Set(properties.map((p) => p.city?.trim().toLowerCase()));
  const withListings = locations.filter((l) => listed.has(l.name.trim().toLowerCase()));
  return getMetadata({ ...homeCopy(summarizeLocations(withListings, properties)), slug: "" });
}

const marqueeItems = [
  { icon: ShieldCheck, label: "Verified Land" },
  { icon: FileCheck2, label: "Clear Documentation" },
  { icon: MapPin, label: "Local Expertise" },
  { icon: Clock3, label: `${firmStats.yearsExperience} Years Experience` },
  { icon: Building2, label: "500+ Verified Projects" },
  { icon: ShieldCheck, label: "100% Transparency Always" },
];

/**
 * Deterministic homepage selection: featured properties first, then the rest,
 * each group keeping the database order (sortOrder asc, createdAt desc).
 * Stable between requests so the page can be cached and crawlers see consistent links.
 */
function selectHomeProperties<T extends { featured?: boolean }>(array: T[], count: number): T[] {
  const featured = array.filter((p) => p.featured);
  const rest = array.filter((p) => !p.featured);
  return [...featured, ...rest].slice(0, count);
}

export default async function HomePage() {
  const properties = await getAllProperties();
  const displayedProperties = selectHomeProperties(properties, 3);
  const faqJsonLd = getFaqPageSchema(HOME_FAQS);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <HeroSlider />
      <HomeSearch properties={properties} />
      <div className="proof-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span className="marquee-item" key={index}>
              <item.icon size={16} strokeWidth={1.5} />
              {item.label}
              <i />
            </span>
          ))}
        </div>
      </div>
      <section className="section-wrap editorial-properties" id="featured" aria-labelledby="featured-title">
        <Reveal>
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Handpicked opportunities</p>
              <h2 id="featured-title">
                Properties selected<br className="hidden sm:inline" /> with purpose.
              </h2>
              <i aria-hidden="true" />
            </div>
            <Link href="/properties" className="text-link">
              View all properties <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
        {displayedProperties.length > 0 && (
          <Reveal className="property-grid editorial-grid reveal-stagger">
            {displayedProperties.map((property) => (
              <PropertyCard property={property} key={property.id} />
            ))}
          </Reveal>
        )}
        <Reveal>
          <div className="flex justify-center mt-10 sm:mt-12">
            <MagneticButton>
              <Link href="/properties" className="button-primary inline-flex items-center gap-2">
                View All Properties <ArrowRight size={17} />
              </Link>
            </MagneticButton>
          </div>
        </Reveal>
      </section>
      <Reveal>
        <section className="about-section" aria-labelledby="about-title">
          <div className="about-copy">
            <p className="eyebrow">About Ratiwal Dream Estates</p>
            <h2 id="about-title">
              Property decisions,<br className="hidden sm:inline" /> made with clarity.
            </h2>
            <p>
              We help buyers and investors discover verified land opportunities across Rajasthan and Maharashtra. Every recommendation is guided by transparency, documentation, and a long-term view.
            </p>
            <ul className="trust-list">
              <li><Check /><span>Clear, honest consultation</span></li>
              <li><Check /><span>Carefully evaluated opportunities</span></li>
              <li><Check /><span>Support from discovery to documentation</span></li>
              <li><Check /><span>End-to-end assistance and legal support</span></li>
            </ul>
            <MagneticButton>
              <Link href="/about" className="button-primary">
                Learn more about us <ArrowRight size={17} />
              </Link>
            </MagneticButton>
          </div>
          <div className="about-visual">
            <div className="about-image-wrap">
              <div className="about-image">
                <Image
                  src="/images/placeholders/insight-placeholder.jpg"
                  alt="Architectural plans under professional review"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={85}
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <div className="floating-badge">
                <i><ShieldCheck size={18} /></i>
                <span><strong>Verified &amp; Transparent</strong><small>Every opportunity reviewed</small></span>
              </div>
            </div>
            <div className="metrics">
              <span><strong><CountUp end={parseInt(firmStats.yearsExperience, 10)} suffix="+" /></strong><small>Years of<br />Experience</small></span>
              <span><strong><CountUp end={parseInt(firmStats.familiesGuided, 10)} suffix="+" /></strong><small>Families<br />Guided</small></span>
              <span><strong><CountUp end={500} suffix="+" /></strong><small>Verified<br />Projects</small></span>
              <span><strong><CountUp end={100} suffix="%" /></strong><small>Transparency<br />Always</small></span>
            </div>
          </div>
        </section>
      </Reveal>
      <PropertyAdvisorSection />
      <Reveal>
        <section className="testimonials-section editorial-testimonials" aria-labelledby="testimonials-title">
          <div className="client-story-feature">
            <div className="client-heading">
              <p className="eyebrow">Client stories</p>
              <h2 id="testimonials-title">
                Trusted through<br className="hidden sm:inline" /> every step.
              </h2>
              <Link
                href="/testimonials"
                className="text-link mt-2.5 mb-5 sm:mb-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#0784C8] hover:underline"
              >
                <span>Read all client story</span>
                <ArrowRight size={15} />
              </Link>
            </div>
            {testimonials[0] && (
              <article className="story-card story-featured">
                <Quote className="story-quote" aria-hidden="true" />
                <div className="stars" role="img" aria-label={`${testimonials[0].rating || 5} out of 5 stars`}>
                  {Array.from({ length: testimonials[0].rating || 5 }, (_, index) => (
                    <Star key={index} fill="currentColor" />
                  ))}
                </div>
                <p>“{testimonials[0].quote}”</p>
                <div className="story-person">
                  <span>{testimonials[0].clientDisplayName.charAt(0)}</span>
                  <div>
                    <strong>{testimonials[0].clientDisplayName}</strong>
                  </div>
                </div>
              </article>
            )}
          </div>
          <div className="story-stack">
            {testimonials.slice(1, 3).map((item) => (
              <article className="story-card" key={item.id}>
                <Quote className="story-quote" aria-hidden="true" />
                <div className="stars" role="img" aria-label={`${item.rating || 5} out of 5 stars`}>
                  {Array.from({ length: item.rating || 5 }, (_, index) => (
                    <Star key={index} fill="currentColor" />
                  ))}
                </div>
                <p>“{item.quote}”</p>
                <div className="story-person">
                  <span>{item.clientDisplayName.charAt(0)}</span>
                  <div>
                    <strong>{item.clientDisplayName}</strong>
                    <small>{item.clientType || `${item.city}, ${item.state}`}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>
      <HomeFAQ />
      <Reveal>
        <section className="prefooter-cta grain" aria-labelledby="cta-title">
          <Image
            src="/images/placeholders/property-placeholder.jpg"
            alt="Premium plotted residential avenue at twilight"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="prefooter-overlay" />
          <div>
            <p className="eyebrow">Start with a conversation</p>
            <h2 id="cta-title">
              Ready to find the<br className="hidden sm:inline" /> right property?
            </h2>
            <p>Speak with our advisors and discover verified opportunities that fit your goals.</p>
            <MagneticButton>
              <Link href="/contact" className="newsletter-button">
                Start a conversation <ArrowRight size={17} />
              </Link>
            </MagneticButton>
          </div>
        </section>
      </Reveal>
    </>
  );
}
