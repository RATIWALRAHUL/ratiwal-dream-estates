/** Retired demo/placeholder URLs that must stay 404. Never re-create these. */
export const RETIRED_PATHS = [
  "/properties/royal-palms-township-ajmer-road-jaipur",
  "/properties/ring-road-logistics-commercial-hub-jaipur",
  "/properties/aerotropolis-prime-plotted-node-navi-mumbai",
  "/properties/imperial-enclave-tonk-road-jaipur",
  "/properties/aravalli-greens-retreat-plots-ajmer",
  "/properties/dmic-industrial-commercial-logistics-bhiwadi",
  "/properties/sample-residential-plot-jaipur",
  "/properties/sample-commercial-plot-navi-mumbai",
  "/locations/other-locations",
];

/** Base URL of the running instance to test (default: local production server). */
export const BASE = (process.env.VERIFY_BASE || process.argv.find((a) => a.startsWith("http")) || "http://localhost:3055").replace(/\/$/, "");

export async function expect404(path: string): Promise<{ path: string; status: number; ok: boolean }> {
  const res = await fetch(BASE + path, { redirect: "manual" });
  return { path, status: res.status, ok: res.status === 404 };
}
