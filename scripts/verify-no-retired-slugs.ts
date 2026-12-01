/**
 * Asserts every retired slug returns a real HTTP 404.
 * Usage: npx tsx scripts/verify-no-retired-slugs.ts [http://localhost:3055]
 */
import { RETIRED_PATHS, expect404, BASE } from "./lib/retired-slugs";

(async () => {
  console.log(`Retired-slug check against ${BASE}`);
  const results = await Promise.all(RETIRED_PATHS.map(expect404));
  for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.status}  ${r.path}`);
  const bad = results.filter((r) => !r.ok);
  console.log(bad.length ? `\n${bad.length} FAILED` : `\nAll ${results.length} retired URLs return 404.`);
  process.exitCode = bad.length ? 1 : 0;
})();
