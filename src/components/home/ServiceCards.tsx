import Image from "next/image";
import { FileCheck2, MapPinned, Scale, Stamp, type LucideIcon } from "lucide-react";
import { Reveal, WordHeading } from "@/components/home/Reveal";
import { SlideScroll } from "@/components/home/SlideScroll";

interface Service {
  title: string;
  text: string;
  icon: LucideIcon;
  /** From public/images/services. `representative` labels a generated picture; drop it when a real photo replaces it. */
  photo: { src: string; alt: string; representative?: boolean };
}

const services: Service[] = [
  {
    title: "Document Verification",
    text: "We review title and approval papers with you before you decide.",
    icon: FileCheck2,
    photo: { src: "/images/services/document-verification.jpg", alt: "Hands going over a plot layout map and a file of papers on a desk", representative: true },
  },
  {
    title: "Site Visit",
    text: "We take you to the plot so you can see the location and surroundings yourself.",
    icon: MapPinned,
    photo: { src: "/images/services/site-visit.jpg", alt: "A couple being shown open plots beside an internal road", representative: true },
  },
  {
    title: "Registry Support",
    text: "We help you from plot selection through to registry.",
    icon: Stamp,
    photo: { src: "/images/services/registry-support.jpg", alt: "A person signing a document while another points to the right place", representative: true },
  },
  {
    title: "Legal Support",
    text: "End-to-end assistance and legal support.",
    icon: Scale,
    photo: { src: "/images/services/legal-support.jpg", alt: "A couple in discussion across an office table with an open file", representative: true },
  },
];

/** "From shortlist to registry.": a row of cards that slides sideways while the page is scrolled down. */
export function ServiceCards() {
  return (
    <section className="slide-section" aria-labelledby="services-title">
      <SlideScroll>
        <div className="slide-head section-heading-row">
          <WordHeading id="services-title" lines={["From shortlist to registry."]} />
        </div>
        <Reveal className="reveal-stagger slide-row">
          {services.map(({ title, text, icon: Icon, photo }, index) => (
            <article className="service-card" key={title}>
              <div className="service-frame">
                <div className="service-photo">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, 430px"
                    quality={80}
                    className="object-cover object-[50%_80%]"
                  />
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                  {photo.representative && <span className="service-note">Representative image</span>}
                </div>
                <span className="service-badge">
                  <Icon aria-hidden="true" />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </Reveal>
      </SlideScroll>
    </section>
  );
}
