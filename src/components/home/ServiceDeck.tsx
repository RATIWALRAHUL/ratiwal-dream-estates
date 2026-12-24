import Image from "next/image";
import { FileCheck2, MapPinned, Scale, Stamp, type LucideIcon } from "lucide-react";
import { DeckScroll } from "@/components/home/DeckScroll";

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

/** The steps from shortlist to registry, stacking on scroll exactly like the property cards. */
export function ServiceDeck() {
  return (
    <DeckScroll>
      {services.map(({ title, text, icon: Icon, photo }, index) => (
        <article className="deck-card service-card" key={title}>
          <div className="deck-info">
            <h3>{title}</h3>
            <p className="deck-desc">{text}</p>
          </div>
          <div className="deck-visual">
            <div className="service-frame">
              <div className="deck-photo">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 760px"
                  quality={80}
                  className="object-cover object-[50%_80%]"
                />
                {photo.representative && <span className="service-note">Representative image</span>}
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <span className="service-badge">
                <Icon aria-hidden="true" />
              </span>
            </div>
          </div>
          <div className="deck-shade" aria-hidden="true" />
        </article>
      ))}
    </DeckScroll>
  );
}
