/**
 * Verifies /sitemap.xml on a running instance:
 *  - every URL is a https://www canonical URL with no filter params
 *  - every URL returns 200, has a self-referential canonical, and no noindex
 *  - every <image:loc> loads (HEAD 200, image/* content-type)
 *  - retired slugs return 404
 * Usage: npx tsx scripts/verify-sitemap.ts [http://localhost:3055]
 * Exit code 1 on any failure.
 */
import { RETIRED_PATHS, REDIRECTED_RETIRED_PATHS, expect404, expectPermanentRedirect, BASE } from "./lib/retired-slugs";

const CANON_ORIGIN = "https://www.ratiwaldreamestates.com";

async function main() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const rows: string[][] = [];
  let failures = 0;
  const fail = (msg: string) => { failures++; return msg; };
  const lastmods = new Set<string>();
  const images: string[] = [];

  for (const b of blocks) {
    const loc = b.match(/<loc>([^<]*)<\/loc>/)![1];
    const lastmod = b.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1] ?? "";
    for (const m of b.matchAll(/<image:loc>([^<]*)<\/image:loc>/g)) images.push(m[1]);
    const notes: string[] = [];
    if (!loc.startsWith(CANON_ORIGIN)) notes.push(fail("not www canonical origin"));
    if (/[?#]/.test(loc)) notes.push(fail("has query/fragment"));
    if (!lastmod) notes.push(fail("no lastmod")); else lastmods.add(lastmod);
    const path = loc.slice(CANON_ORIGIN.length);
    const res = await fetch(BASE + path, { redirect: "manual" });
    const html = res.status === 200 ? await res.text() : "";
    const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
    const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
    if (res.status !== 200) notes.push(fail(`HTTP ${res.status}`));
    else {
      if (canon !== loc) notes.push(fail(`canonical=${canon || "none"}`));
      if (/noindex/i.test(robots)) notes.push(fail("noindex"));
    }
    rows.push([String(res.status), path || "/", lastmod.slice(0, 10), notes.join("; ") || "ok"]);
  }

  // Images
  let imgFail = 0;
  for (const url of [...new Set(images)]) {
    try {
      const r = await fetch(url, { method: "HEAD" });
      const ct = r.headers.get("content-type") || "";
      if (r.status !== 200 || !ct.startsWith("image/")) { imgFail++; console.log(`IMAGE FAIL ${r.status} ${ct} ${url}`); }
    } catch { imgFail++; console.log(`IMAGE FAIL (network) ${url}`); }
  }
  failures += imgFail;

  console.log(`\nSitemap check against ${BASE}: ${blocks.length} URLs, ${new Set(images).size} images, ${lastmods.size} distinct lastmod values\n`);
  console.table(rows.map(([status, path, lastmod, note]) => ({ status, path, lastmod, note })));

  const retired = await Promise.all(RETIRED_PATHS.map(expect404));
  for (const r of retired) if (!r.ok) { failures++; console.log(`RETIRED NOT 404: ${r.status} ${r.path}`); }
  console.log(`Retired URLs returning 404: ${retired.filter((r) => r.ok).length}/${retired.length}`);

  const redirected = await Promise.all(
    REDIRECTED_RETIRED_PATHS.map((entry) => expectPermanentRedirect(entry.from, entry.to))
  );
  for (const r of redirected) if (!r.ok) { failures++; console.log(`REDIRECT CHECK FAILED: ${r.status} ${r.path} -> ${r.location}`); }
  console.log(`Intentionally redirected retired URLs: ${redirected.filter((r) => r.ok).length}/${redirected.length}`);

  console.log(failures ? `\n${failures} FAILURE(S)` : "\nALL CHECKS PASSED");
  process.exitCode = failures ? 1 : 0;
}
main();
