/**
 * Second pass on the Happy Greenova City data (after scripts/seed-happy-greenova.ts):
 *   - property.media: adds the site-map crop (IMAGE) and the Happy Group company-profile video (VIDEO with poster)
 *   - property.fullDescription: adds the land-parcel sentence from the developer's layout plan sheet
 *   - location.lastVerifiedAt: removed (the Dholera data comes from the supplied deck and was not independently verified, so the
 *     location page must not print "data verified" dates); property.seo.metaTitleExact: true (page title = the stored metaTitle)
 *   - location.infrastructureHighlights: adds the Ahmedabad-Dholera Expressway (TESTING) and the announced / planned
 *     projects (ANNOUNCED, PROPOSED); location.faq: adds the expressway question
 *
 *   npx tsx scripts/update-happy-greenova.ts                # DRY RUN: validates and shows the diff, writes nothing
 *   npx tsx scripts/update-happy-greenova.ts --apply        # backup first, then writes
 *   npx tsx scripts/update-happy-greenova.ts --restore=backups/happy-greenova-update-<timestamp> --apply
 *
 * Idempotent (media matched by URL, description by sentence, infrastructure/FAQ by name/question). Only these
 * fields are touched; publication status is not changed (see scripts/publish-happy-greenova.ts).
 */
import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import mongoose from "mongoose";

for (const line of readFileSync(resolve(process.cwd(), ".env.local"), "utf-8").split("\n")) {
  const t = line.trim();
  if (t && !t.startsWith("#")) {
    const i = t.indexOf("=");
    if (i > 0) process.env[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
}

import { Location } from "../src/models/Location";
import { Property } from "../src/models/Property";

const APPLY = process.argv.includes("--apply");
const restoreArg = process.argv.find((a) => a.startsWith("--restore="));
const STAGING = resolve(process.cwd(), "docs/reports/happy-greenova/staging");

interface ManifestEntry { url: string; fileId: string; altText: string; caption: string; width: number; height: number }
const manifest = JSON.parse(readFileSync(join(STAGING, "manifest.json"), "utf-8")) as Record<string, ManifestEntry>;
const siteMap = manifest["happy-greenova-city-site-map-crop.webp"];
const video = manifest["happy-group-company-profile-480p.mp4"];
const poster = manifest["happy-group-company-profile-poster.webp"];
if (!siteMap || !video || !poster) throw new Error("manifest.json is missing the site map, video or poster (run upload-happy-greenova-media.ts --apply)");

const PARCELS =
  "The layout plan sheet supplied by the developer lists the land as C.S. Nos. NA1340, NA1339, NA1335, NA1334, NA1342 and NA1341 and Resurvey No. 1345 of Village Pipli. Match these numbers with the title documents before you buy.";

const infra = (o: Record<string, unknown>) => ({ isPublic: true, ...o });
const EXTRA_INFRA = [
  infra({
    name: "Ahmedabad–Dholera Expressway",
    category: "Road Connectivity",
    status: "TESTING",
    description:
      "A 109 km greenfield expressway (NE-8) linking Ahmedabad and Bhavnagar districts with Dholera SIR, reported at ₹5,800 crore. PIB said the road had been opened to the public for testing while final operational readiness was being assessed.",
    source: "Press Information Bureau, Government of India",
    sourceUrl: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2233516&lang=1&reg=3",
  }),
  infra({
    name: "Fujifilm semiconductor-materials facility",
    category: "Semiconductor & Industry",
    status: "ANNOUNCED",
    description:
      "A phased facility of about ₹800 crore announced in 2026 and linked to the semiconductor-materials ecosystem; Fujifilm also reported an MoU with Tata Electronics. It is an announcement, not a running plant.",
    source: "The Economic Times (19 Sep 2026)",
  }),
  infra({
    name: "L&T Vyoma data-centre campus",
    category: "Digital Infrastructure",
    status: "ANNOUNCED",
    description:
      "An MoU with the Gujarat Government, reported in February 2026, for a 250 MW green, AI-ready data-centre campus worth ₹25,000 crore. Feasibility work on land, utilities and sustainability is under way; operations are targeted around 2028.",
    source: "Times of India (21 Feb 2026); Akashvani",
  }),
  infra({
    name: "Tata Chemicals battery materials site",
    category: "Industry",
    status: "ANNOUNCED",
    description:
      "A 127-acre Dholera site identified for lithium-ion battery materials, cells, packs and recycling, with up to 10 GWh of annual capacity potential in the company's FY 2019–20 report. The current construction status is not confirmed.",
    source: "Tata Chemicals annual report FY 2019–20; Times of India (12 Jul 2019)",
  }),
  infra({
    name: "INOX Air Products electronic specialty gas hub",
    category: "Industry",
    status: "PROPOSED",
    description:
      "Land acquired in Dholera for a ₹500 crore hub for ultra-high-purity electronic gases, described by the company as in advanced planning in October 2025.",
    source: "INOX Air Products release (6 Oct 2025)",
  }),
];
const EXTRA_FAQ = {
  question: "Is the Ahmedabad–Dholera Expressway open?",
  answer:
    "The Press Information Bureau reported that the 109 km expressway had been opened to the public for testing while its final operational readiness was being assessed. Treat it as open for testing rather than fully operational, and check the source linked in the infrastructure section for updates.",
};

async function main() {
  if ((process.env.MONGODB_DB_NAME || "ratiwal_dream_estates") !== "ratiwal_dream_estates") throw new Error("Wrong database");
  await mongoose.connect(process.env.MONGODB_URI!, { dbName: "ratiwal_dream_estates" });
  const prop = await Property.findOne({ slug: "happy-greenova-city" });
  const loc = await Location.findOne({ slug: "dholera" });
  if (!prop || !loc) throw new Error("Property or location not found. Run seed-happy-greenova.ts first.");

  // ---------------------------------------------------------------- restore
  if (restoreArg) {
    const dir = resolve(process.cwd(), restoreArg.slice("--restore=".length));
    const file = join(dir, "before.json");
    if (!existsSync(file)) throw new Error(`before.json not found in ${dir}`);
    const before = JSON.parse(readFileSync(file, "utf-8"));
    console.log(`${APPLY ? "APPLY" : "DRY RUN"} restore from ${dir}`);
    if (!APPLY) { console.log("Dry run only."); return; }
    await Property.updateOne({ _id: prop._id }, { $set: { media: before.property.media, fullDescription: before.property.fullDescription, "seo.metaTitleExact": Boolean(before.property.metaTitleExact) } });
    await Location.updateOne({ _id: loc._id }, before.location.lastVerifiedAt
      ? { $set: { infrastructureHighlights: before.location.infrastructureHighlights, faq: before.location.faq, lastVerifiedAt: new Date(before.location.lastVerifiedAt) } }
      : { $set: { infrastructureHighlights: before.location.infrastructureHighlights, faq: before.location.faq }, $unset: { lastVerifiedAt: "" } });
    console.log("Restored media, fullDescription, metaTitleExact, infrastructureHighlights, faq and lastVerifiedAt.");
    return;
  }

  console.log(`${APPLY ? "APPLY" : "DRY RUN"} (publication status is not touched)\n`);
  const before = {
    property: { media: prop.toObject().media, fullDescription: prop.fullDescription, metaTitleExact: prop.seo?.metaTitleExact },
    location: { infrastructureHighlights: loc.toObject().infrastructureHighlights, faq: loc.toObject().faq, lastVerifiedAt: loc.lastVerifiedAt },
  };

  // ---- property
  const have = new Set(prop.media.map((m) => m.url));
  const addMedia: Record<string, unknown>[] = [];
  let order = prop.media.length;
  if (!have.has(siteMap.url)) {
    addMedia.push({ type: "IMAGE", url: siteMap.url, storagePublicId: siteMap.fileId, provider: "imagekit", altText: siteMap.altText, caption: siteMap.caption, width: siteMap.width, height: siteMap.height, sortOrder: order++, isPrimary: false, publicationStatus: "ACTIVE" });
  }
  if (!have.has(video.url)) {
    addMedia.push({ type: "VIDEO", url: video.url, posterUrl: poster.url, storagePublicId: video.fileId, provider: "imagekit", altText: video.altText, caption: video.caption, width: video.width, height: video.height, sortOrder: order++, isPrimary: false, publicationStatus: "ACTIVE" });
  }
  addMedia.forEach((m) => prop.media.push(m as never));
  const addParcels = !prop.fullDescription.includes("C.S. Nos. NA1340");
  if (addParcels) prop.fullDescription = `${prop.fullDescription}\n\n${PARCELS}`;

  // ---- location
  const names = new Set(loc.infrastructureHighlights.map((i) => i.name));
  const newInfra = EXTRA_INFRA.filter((i) => !names.has(i.name as string));
  newInfra.forEach((i) => loc.infrastructureHighlights.push(i as never));
  loc.infrastructureHighlights.forEach((i, idx) => { i.sortOrder = idx; });
  const addFaq = !loc.faq.some((f) => f.question === EXTRA_FAQ.question);
  if (addFaq) loc.faq.push(EXTRA_FAQ as never);

  const dropVerified = Boolean(loc.lastVerifiedAt);
  if (dropVerified) loc.lastVerifiedAt = undefined;
  const setExact = !prop.seo.metaTitleExact;
  if (setExact) prop.seo.metaTitleExact = true;

  await prop.validate();
  await loc.validate();
  console.log(`Property: +${addMedia.length} media (${addMedia.map((m) => m.type).join(", ") || "none"}), survey sentence ${addParcels ? "ADDED" : "already there"}; media now ${prop.media.length}`);
  console.log(`Location: +${newInfra.length} infrastructure items (${newInfra.map((i) => i.status).join(", ") || "none"}), expressway FAQ ${addFaq ? "ADDED" : "already there"}; infrastructure now ${loc.infrastructureHighlights.length}, FAQs ${loc.faq.length}`);
  console.log(`Location lastVerifiedAt: ${dropVerified ? "REMOVED" : "already empty"}; property seo.metaTitleExact: ${setExact ? "SET true" : "already true"}`);
  console.log("Both documents pass validation.");
  if (!APPLY) { console.log("Dry run only: nothing written."); return; }
  if (!addMedia.length && !addParcels && !newInfra.length && !addFaq && !dropVerified && !setExact) { console.log("Nothing to change."); return; }

  const dir = resolve(process.cwd(), `backups/happy-greenova-update-${new Date().toISOString().replace(/[:.]/g, "-")}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "before.json"), JSON.stringify(before, null, 2));
  await prop.save();
  await loc.save();
  console.log(`\nSaved. Previous values: ${dir}\\before.json`);
  console.log(`Undo: npx tsx scripts/update-happy-greenova.ts --restore=${dir.replace(process.cwd() + "\\", "").replace(/\\/g, "/")} --apply`);
}

main()
  .catch((e) => { console.error("FAILED:", e instanceof Error ? e.message : e); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
