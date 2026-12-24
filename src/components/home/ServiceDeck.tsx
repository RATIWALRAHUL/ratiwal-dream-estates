import Image from "next/image";
import { FileCheck2, MapPinned, Scale, Stamp, type LucideIcon } from "lucide-react";
import { DeckScroll } from "@/components/home/DeckScroll";

interface Service {
  title: string;
  text: string;
  icon: LucideIcon;
  /** A real photo from public/images/services. Until one is set, the card shows a marked empty panel. */
  photo?: { src: string; alt: string };
}

const services: Service[] = [
  {
    title: "Document Verification",
    text: "We review title and approval papers with you before you decide.",
    icon: FileCheck2,
  },
  {
    title: "Site Visit",
    text: "We take you to the plot so you can see the location and surroundings yourself.",
    icon: MapPinned,
  },
  {
    title: "Registry Support",
    text: "We help you from plot selection through to registry.",
    icon: Stamp,
  },
  {
    title: "Legal Support",
    text: "End-to-end assistance and legal support.",
    icon: Scale,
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
                {photo ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 760px"
                    quality={80}
                    className="object-cover"
                  />
                ) : (
                  <p className="service-empty">Photo to be added</p>
                )}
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
