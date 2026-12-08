import type { Property } from "@/types/property";
import { PRICE_DISCLAIMER_EN, PRICE_DISCLAIMER_HI } from "@/lib/approx-price";

/**
 * Approximate price with its disclaimer directly beside it, or the plain "Price on Request"
 * label when the owner has not supplied a price. The disclaimer is shown only with a price.
 */
export function ApproxPrice({
  property,
  priceClassName,
  noteClassName = "text-[11px] leading-snug text-slate-500",
}: {
  property: Pick<Property, "priceLabel" | "approxPrice">;
  priceClassName?: string;
  noteClassName?: string;
}) {
  const approx = property.approxPrice;
  if (!approx) return <span className={priceClassName}>{property.priceLabel}</span>;
  return (
    <span className="block">
      <span className={priceClassName}>{approx.label}</span>
      <span className={`block mt-1 ${noteClassName}`}>
        Price as of {approx.asOf}. {PRICE_DISCLAIMER_EN}
      </span>
      <span lang="hi" className={`block mt-0.5 ${noteClassName}`}>{PRICE_DISCLAIMER_HI}</span>
    </span>
  );
}
