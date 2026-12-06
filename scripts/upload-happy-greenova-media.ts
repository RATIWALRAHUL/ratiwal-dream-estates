/**
 * Upload the Happy Greenova City (Dholera, Gujarat) web media to ImageKit.
 *
 *   npx tsx scripts/upload-happy-greenova-media.ts            # DRY RUN (default): checks files + what already exists
 *   npx tsx scripts/upload-happy-greenova-media.ts --apply    # uploads what is missing
 *   npx tsx scripts/upload-happy-greenova-media.ts --apply --force   # also re-uploads files whose size differs
 *
 * Idempotent: fixed file names + useUniqueFileName:false, and a remote existence check first, so running it
 * again never creates duplicates. Writes manifest.json (urls, ids, alt text, captions, sizes) next to the
 * staged files for the later (separately approved) database step. This script touches ImageKit only, never MongoDB.
 *
 * Not uploaded on purpose: the original marketing PDF (QR codes) and the approved-map PDFs (owner names and
 * signatures). The connectivity map is uploaded only as a crop that removes the developer's "Location
 * Benefits" claims box and a third-party project label (the Google My Maps watermark stays as attribution).
 */
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import ImageKit from "imagekit";
import sharp from "sharp";

for (const line of readFileSync(resolve(process.cwd(), ".env.local"), "utf-8").split("\n")) {
  const t = line.trim();
  if (t && !t.startsWith("#")) {
    const i = t.indexOf("=");
    if (i > 0) process.env[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
}

const APPLY = process.argv.includes("--apply");
const FORCE = process.argv.includes("--force");
const dirArg = process.argv.find((a) => a.startsWith("--dir="));
const DIR = resolve(process.cwd(), dirArg ? dirArg.slice(6) : "docs/reports/happy-greenova/staging");
const FOLDER = "/dreamestate/projects/dholera/happy-greenova-city";
const TAGS = ["dreamestate", "dholera", "happy-greenova-city"];

interface Asset {
  fileName: string;
  role: string;
  originalFilename: string;
  safeDisplayName: string;
  altText: string;
  caption: string;
  /** Video only: sharp cannot read it. */
  width?: number;
  height?: number;
  durationSeconds?: number;
}

const ASSETS: Asset[] = [
  {
    fileName: "happy-greenova-city-main-gate-1843.webp",
    role: "main-gate (primary card image)",
    originalFilename: "Happy Greennova Marketing MAP.pdf (embedded entrance render)",
    safeDisplayName: "Happy Greenova City main entrance gate render",
    altText: "Architectural render of the Happy Greenova City entrance gate: three tapering golden pylons joined by a ring arch carrying the project name",
    caption: "Entrance gate of Happy Greenova City, Dholera, as rendered in the developer's marketing layout.",
  },
  {
    fileName: "happy-greenova-city-main-gate-1000.webp",
    role: "main-gate (1000 px)",
    originalFilename: "Happy Greennova Marketing MAP.pdf (embedded entrance render)",
    safeDisplayName: "Happy Greenova City main entrance gate render (1000 px)",
    altText: "Architectural render of the Happy Greenova City entrance gate: three tapering golden pylons joined by a ring arch carrying the project name",
    caption: "Entrance gate of Happy Greenova City, Dholera, as rendered in the developer's marketing layout.",
  },
  {
    fileName: "happy-greenova-city-layout-map-2000.webp",
    role: "layout-map",
    originalFilename: "Happy Greennova Marketing MAP.pdf",
    safeDisplayName: "Happy Greenova City marketing layout plan",
    altText: "Marketing layout plan of Happy Greenova City, Dholera, showing plots P-1 to P-215, internal roads and the river along the left edge",
    caption: "Marketing layout plan of Happy Greenova City as supplied by the developer. Plot numbers P-1 to P-215 and the plot-size table are as printed on the plan.",
  },
  {
    fileName: "happy-greenova-city-layout-map-1000.webp",
    role: "layout-map (1000 px)",
    originalFilename: "Happy Greennova Marketing MAP.pdf",
    safeDisplayName: "Happy Greenova City marketing layout plan (1000 px)",
    altText: "Marketing layout plan of Happy Greenova City, Dholera, showing plots P-1 to P-215, internal roads and the river along the left edge",
    caption: "Marketing layout plan of Happy Greenova City as supplied by the developer. Plot numbers P-1 to P-215 and the plot-size table are as printed on the plan.",
  },
  {
    fileName: "happy-greenova-city-site-map-crop.webp",
    role: "site-map",
    originalFilename: "HAPPY GREENOVA CITY MAP CONNECTIVITY.pdf (cropped: site marker, roads and surroundings)",
    safeDisplayName: "Happy Greenova City site marker and surroundings (Google My Maps extract)",
    altText: "Satellite map extract with a green marker for the Happy Greenova City site beside Pipali village, yellow road lines including the Ahmedabad–Dholera Expressway, and the Dholera zone in purple at the bottom",
    caption: "Map extract supplied by the developer (Google My Maps imagery). It marks the project site only; the distance and travel-time claims on the original map are not reproduced.",
  },
  {
    fileName: "happy-group-company-profile-poster.webp",
    role: "video-poster",
    originalFilename: "WhatsApp Video 2026-12-06 at 9.28.22 AM.mp4 (frame at 3 s)",
    safeDisplayName: "Happy Group company profile video poster",
    altText: "Title slide of the Happy Group company profile video: A Legacy of Development, Transforming Land into Opportunities Since 2016, beside two photographs of Happy Group office buildings",
    caption: "Happy Group company profile (video title slide).",
  },
  {
    fileName: "happy-group-company-profile-480p.mp4",
    role: "video",
    originalFilename: "WhatsApp Video 2026-12-06 at 9.28.22 AM.mp4",
    safeDisplayName: "Happy Group Company Profile",
    altText: "Happy Group Company Profile video",
    caption: "Happy Group Company Profile (supplied by Happy Group). Figures in the video are Happy Group's own statements.",
    width: 848,
    height: 478,
    durationSeconds: 374.7,
  },
];

const ik = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

async function remoteFile(fileName: string) {
  const found = await ik.listFiles({ path: FOLDER, searchQuery: `name = "${fileName}"`, limit: 5 });
  return (found as { name: string; size: number; url: string; fileId: string; filePath: string }[]).find((f) => f.name === fileName);
}

async function main() {
  const missingEnv = ["IMAGEKIT_PUBLIC_KEY", "IMAGEKIT_PRIVATE_KEY", "IMAGEKIT_URL_ENDPOINT"].filter((k) => !process.env[k]);
  if (missingEnv.length) throw new Error(`Missing env: ${missingEnv.join(", ")}`);
  console.log(`${APPLY ? "APPLY" : "DRY RUN"} -> ImageKit folder ${FOLDER}\nstaging dir: ${DIR}\n`);

  const manifestPath = join(DIR, "manifest.json");
  const manifest: Record<string, unknown> = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf-8")) : {};
  let problems = 0;

  for (const a of ASSETS) {
    const path = join(DIR, a.fileName);
    if (!existsSync(path)) { console.log(`MISSING LOCAL  ${a.fileName}`); problems++; continue; }
    const size = statSync(path).size;
    let { width, height } = a;
    if (!width) { const m = await sharp(path).metadata(); width = m.width; height = m.height; }
    const remote = await remoteFile(a.fileName);
    const same = remote && remote.size === size;
    const action = !remote ? "UPLOAD" : same ? "SKIP (already there, same size)" : FORCE ? "REPLACE (size differs, --force)" : "SKIP (exists with different size; use --force)";
    console.log(`${action.padEnd(34)} ${a.fileName}  ${width}x${height}  ${(size / 1024).toFixed(0)} KB`);

    let rec = remote ? { url: remote.url, fileId: remote.fileId, filePath: remote.filePath } : undefined;
    if (APPLY && (!remote || (!same && FORCE))) {
      const res = await ik.upload({ file: readFileSync(path), fileName: a.fileName, folder: FOLDER, useUniqueFileName: false, tags: [...TAGS, a.role.split(" ")[0]] });
      rec = { url: res.url, fileId: res.fileId, filePath: res.filePath };
      console.log(`   uploaded -> ${res.url}`);
    }
    if (rec) {
      manifest[a.fileName] = { ...rec, role: a.role, originalFilename: a.originalFilename, safeDisplayName: a.safeDisplayName, altText: a.altText, caption: a.caption, width, height, aspectRatio: width && height ? +(width / height).toFixed(4) : undefined, sizeBytes: size, ...(a.durationSeconds ? { durationSeconds: a.durationSeconds } : {}) };
    }
  }
  if (APPLY) { writeFileSync(manifestPath, JSON.stringify(manifest, null, 2)); console.log(`\nmanifest written: ${manifestPath}`); }
  else console.log("\nDry run only: nothing uploaded, nothing written. Re-run with --apply.");
  if (problems) process.exitCode = 1;
}

main().catch((e) => { console.error("FAILED:", e instanceof Error ? e.message : e); process.exit(1); });
