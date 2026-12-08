/** Shown directly next to every approximate price. English and Hindi, as supplied by the owner. */
export const PRICE_DISCLAIMER_EN =
  "Indicative price only. The website does not quote the final price. Final price is confirmed in writing after discussion with our advisor and depends on plot, location, availability and charges. Taxes, registry and other charges are extra.";
export const PRICE_DISCLAIMER_HI =
  "वेबसाइट पर कीमत केवल अनुमानित है। अंतिम कीमत बातचीत के बाद लिखित में तय होगी।";

export interface ApproxPriceInput {
  approxPriceMin?: number;
  approxPriceMax?: number;
  priceUnit?: "PER_SQ_YD" | "PER_SQ_FT";
  priceUpdatedOn?: Date | string;
}

const UNIT_LABEL = { PER_SQ_YD: "sq. yd", PER_SQ_FT: "sq. ft" } as const;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * "Approx. ₹X - ₹Y per sq. yd" plus the "as of" date, or null when the owner has not supplied
 * every field. Never estimates: an incomplete record is "Price on request".
 */
export function formatApproxPrice(p: ApproxPriceInput): { label: string; asOf: string } | null {
  const { approxPriceMin: min, approxPriceMax: max, priceUnit, priceUpdatedOn } = p;
  if (!(min && min > 0) || !(max && max >= min) || !priceUnit || !priceUpdatedOn) return null;
  const date = new Date(priceUpdatedOn);
  if (Number.isNaN(date.getTime())) return null;
  return {
    label: `Approx. ${inr(min)} - ${inr(max)} per ${UNIT_LABEL[priceUnit]}`,
    asOf: date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  };
}
