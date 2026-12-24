import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Property } from "@/types/property";
import { ApproxPrice } from "@/components/property/ApproxPrice";
import { DeckScroll } from "@/components/home/DeckScroll";
import { plotSizeRange } from "@/lib/utils/plot-sizes";
import { reraStatusText } from "@/lib/utils/rera";
import { displayOrFallback, stripPlaceholder } from "@/lib/propertyFormatters";

/**
 * Featured properties as large cards that stack while scrolling on wide screens (plain list on small ones).
 * Every card has the same height and the same sticky top, so the front card always covers the ones behind it,
 * whatever their number. The layout is plain HTML and CSS; DeckScroll only adds the shrink and shade.
 */
export function PropertyDeck({ properties }: { properties: Property[] }) {
  return (
    <DeckScroll>
      {properties.map((property, index) => {
        const name = displayOrFallback(property.name, "Property details on request");
        const place =
          [stripPlaceholder(property.location), property.city].filter(Boolean).join(", ") || "Location on request";
        const href = `/properties/${property.slug}`;
        const image = property.images[0];
        const rera = property.reraInfo?.reraNumber ? property.reraInfo : undefined;
        // Only what is stored for the property; a missing fact leaves its row out.
        const facts = [
          { label: "Plot sizes", value: plotSizeRange(property.plotSizes) },
          { label: "RERA number", value: rera?.reraNumber },
          { label: "Status on RERA", value: rera?.projectStatus && reraStatusText(rera) },
        ].filter((fact) => fact.value);
        return (
          <article className="deck-card" key={property.id}>
            <div className="deck-info">
              <p className="deck-meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{place}</span>
                {property.status !== "Available" && <span>{property.status}</span>}
              </p>
              <h3>
                <Link href={href}>{name}</Link>
              </h3>
              <p className="deck-desc">
                {displayOrFallback(property.shortDescription, "Full details available on request from our advisory team.")}
              </p>
              {facts.length > 0 && (
                <dl className="deck-facts">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="deck-actions">
                <Link href={href} className="button-primary" aria-label={`View details of ${name}`}>
                  View Details <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <div className="deck-price">
                  <ApproxPrice property={property} noteClassName="text-(length:--fs-label) leading-snug" />
                </div>
              </div>
            </div>
            <div className="deck-visual">
              {image && (
                <div className="deck-photo">
                  <Image
                    src={image}
                    alt={property.imageAlts?.[0] || name}
                    fill
                    sizes="(max-width: 900px) 100vw, 640px"
                    quality={80}
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            <div className="deck-shade" aria-hidden="true" />
          </article>
        );
      })}
    </DeckScroll>
  );
}
