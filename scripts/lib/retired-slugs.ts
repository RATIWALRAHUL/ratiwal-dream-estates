/** Retired demo/placeholder URLs that must stay 404. Never re-create these. */
export const RETIRED_PATHS = [
  "/properties/royal-palms-township-ajmer-road-jaipur",
  "/properties/ring-road-logistics-commercial-hub-jaipur",
  "/properties/aerotropolis-prime-plotted-node-navi-mumbai",
  "/properties/imperial-enclave-tonk-road-jaipur",
  "/properties/aravalli-greens-retreat-plots-ajmer",
  "/properties/sample-residential-plot-jaipur",
  "/properties/sample-commercial-plot-navi-mumbai",
  "/locations/other-locations",
];

/** Retired paths intentionally permanently redirected in next.config.ts. */
export const REDIRECTED_RETIRED_PATHS = [
  {
    from: "/properties/dmic-industrial-commercial-logistics-bhiwadi",
    to: "/locations/bhiwadi",
  },
];

/** Base URL of the running instance to test (default: local production server). */
export const BASE = (process.env.VERIFY_BASE || process.argv.find((a) => a.startsWith("http")) || "http://localhost:3055").replace(/\/$/, "");

export async function expect404(path: string): Promise<{ path: string; status: number; ok: boolean }> {
  const res = await fetch(BASE + path, { redirect: "manual" });
  return { path, status: res.status, ok: res.status === 404 };
}

export async function expectPermanentRedirect(
  from: string,
  expectedDest: string
): Promise<{ path: string; status: number; location: string; ok: boolean }> {
  const res = await fetch(BASE + from, { redirect: "manual" });
  const loc = res.headers.get("location") ?? "";
  const isRedirect = res.status === 301 || res.status === 308;
  const matches = loc === expectedDest || loc.endsWith(expectedDest);
  return { path: from, status: res.status, location: loc, ok: isRedirect && matches };
}
