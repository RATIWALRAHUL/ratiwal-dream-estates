/**
 * Asserts every retired slug returns a real HTTP 404.
 * Usage: npx tsx scripts/verify-no-retired-slugs.ts [http://localhost:3055]
 */
import { RETIRED_PATHS, REDIRECTED_RETIRED_PATHS, expect404, expectPermanentRedirect, BASE } from "./lib/retired-slugs";

(async () => {
  console.log(`Retired-slug check against ${BASE}`);
  const results = await Promise.all(RETIRED_PATHS.map(expect404));
  const redirResults = await Promise.all(
    REDIRECTED_RETIRED_PATHS.map((r) => expectPermanentRedirect(r.from, r.to))
  );
  for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.status}  ${r.path}`);
  for (const r of redirResults) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.status}  ${r.path} -> ${r.location}`);
  const bad = [...results, ...redirResults].filter((r) => !r.ok);
  console.log(bad.length ? `\n${bad.length} FAILED` : `\nAll ${results.length} retired 404 URLs and ${redirResults.length} permanent redirects verified.`);
  process.exitCode = bad.length ? 1 : 0;
})();
