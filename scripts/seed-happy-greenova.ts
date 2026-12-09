/**
 * Seed Happy Greenova City (Dholera, Gujarat): 1 Location, 1 Property, 213 PlotOptions, 2 MediaAssets.
 *
 *   npx tsx scripts/seed-happy-greenova.ts            # DRY RUN (default): validates every document, writes nothing
 *   npx tsx scripts/seed-happy-greenova.ts --apply    # backup first, then inserts what does not exist yet
 *
 * Safe by construction:
 *  - INSERT ONLY. An existing document with the same slug / plotNumber is skipped, never overwritten.
 *  - Everything is created as DRAFT / UNVERIFIED (not public, no verification timestamp is invented).
 *  - --apply first writes backups/happy-greenova-<timestamp>/ (full export of the touched collections + a
 *    created.json with the ids it inserts). scripts/rollback-happy-greenova.ts deletes exactly those ids.
 *  - Never records a price, a plot status other than ON_REQUEST, a facing, a RERA number, an approving
 *    authority, coordinates or survey numbers (see docs/owner-todo.md).
 *  - Refuses to run against any database other than ratiwal_dream_estates.
 */
import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import mongoose, { Types } from "mongoose";

for (const line of readFileSync(resolve(process.cwd(), ".env.local"), "utf-8").split("\n")) {
  const t = line.trim();
  if (t && !t.startsWith("#")) {
    const i = t.indexOf("=");
    if (i > 0) process.env[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
}

import { Location } from "../src/models/Location";
import { Property } from "../src/models/Property";
import { PlotOption } from "../src/models/PlotOption";
import { MediaAsset } from "../src/models/MediaAsset";

const APPLY = process.argv.includes("--apply");
const DB_NAME = "ratiwal_dream_estates";
const SITE = "https://www.ratiwaldreamestates.com";
const UPLOADER_EMAIL = "ratiwaldreamrealty@gmail.com"; // official business email (never a placeholder)
const STAGING = resolve(process.cwd(), "docs/reports/happy-greenova/staging");

interface ManifestEntry { url: string; fileId: string; filePath: string; originalFilename: string; safeDisplayName: string; altText: string; caption: string; width: number; height: number; sizeBytes: number }
const manifest = JSON.parse(readFileSync(join(STAGING, "manifest.json"), "utf-8")) as Record<string, ManifestEntry>;
const gate = manifest["happy-greenova-city-main-gate-1843.webp"];
const layout = manifest["happy-greenova-city-layout-map-2000.webp"];
if (!gate || !layout) throw new Error("manifest.json is missing the gate or layout map entry (run scripts/upload-happy-greenova-media.ts --apply first)");

const plotData = JSON.parse(readFileSync(resolve(process.cwd(), "scripts/data/happy-greenova-plots.json"), "utf-8")) as {
  dims: Record<string, { widthFeet: number; lengthFeet: number }>;
  excluded: { n: number }[];
  plots: { n: number; sqYd: number }[];
};

const sqYdToSqFt = (sqYd: number) => (sqYd === 111.11 ? 1000 : sqYd === 100 ? 900 : Math.round(sqYd * 9 * 100) / 100);

// ---------------------------------------------------------------- Location
const locationDoc = {
  name: "Dholera",
  slug: "dholera",
  city: "Dholera",
  state: "Gujarat",
  country: "India",
  region: "Dholera Special Investment Region (SIR)",
  tagline: "A planned industrial city-region on Gujarat's Gulf of Khambhat coast",
  shortDescription:
    "Dholera is a planned Special Investment Region in Ahmedabad district, Gujarat, about 70 km from Ahmedabad. This page lists the major infrastructure and industrial projects around it with their current status and sources, kept separate from projects that are only announced or planned.",
  longDescription:
    "Dholera SIR is a government-planned industrial region of about 920 sq km along the Gulf of Khambhat, developed under the Delhi–Mumbai Industrial Corridor programme and administered by the Dholera Special Investment Regional Development Authority (DSIRDA). Only a small part of it, the 22.54 sq km Activation Area, is the first pocket planned for early infrastructure. The overall boundary, the planning area and the developable area are different planning layers, so the 920 sq km figure should not be read as land that is already built.\n\nProjects around Dholera are at very different stages: some are operating, some are under construction, some are approved and some are only announced or at MoU stage. The table on this page states the stage of each project and where the information comes from. Buyers should check any plot's survey number against the approved layout and applicable clearances (including Coastal Regulation Zone limits) before relying on any growth story.",
  supportedPropertyTypes: ["RESIDENTIAL_PLOT"],
  infrastructureHighlights: [
    {
      name: "Tata Electronics–PSMC semiconductor fab",
      category: "Semiconductor & Industry",
      status: "UNDER_CONSTRUCTION",
      description:
        "A 300 mm commercial semiconductor fab with a design capacity of 50,000 wafer starts a month and an announced investment of about ₹91,000 crore. The government signed a fiscal-support agreement in March 2025 and notified the SEZ in April 2026. A completion target of August 2027 has been reported; that is a forecast, not a commissioning date.",
      source: "Tata Group (29 Feb 2024); PIB (5 Mar 2025, 16 Apr 2026); Times of India (16 Nov 2026)",
      isPublic: true,
      sortOrder: 0,
    },
    {
      name: "Tata Power 300 MW solar project",
      category: "Renewable Energy",
      status: "OPERATIONAL",
      description:
        "A 300 MW solar generation project commissioned in April 2022 on roughly 1,320 acres. The company reports expected generation of about 774 million units a year.",
      source: "Tata Power official project page; Indian Express (5 Apr 2022)",
      isPublic: true,
      sortOrder: 1,
    },
    {
      name: "ReNew solar cell and module plant",
      category: "Renewable Energy",
      status: "OPERATIONAL",
      description:
        "A manufacturing plant on about 55 acres with 2.4 GW of module capacity and 2.5 GW of cell capacity. ReNew's FY 2025–26 annual report describes a further 4 GW TOPCon cell facility as under advanced construction.",
      source: "ReNew official manufacturing site; ReNew Annual Report FY 2025–26",
      isPublic: true,
      sortOrder: 2,
    },
    {
      name: "Dholera International Airport",
      category: "Air Connectivity",
      status: "UNDER_CONSTRUCTION",
      description:
        "A greenfield airport for passengers and cargo. The Union Civil Aviation Minister reviewed construction progress with the Airports Authority of India and the Gujarat government and discussed a roadmap for completion. It is not described as operational.",
      source: "Press Information Bureau, Government of India",
      sourceUrl: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2284609&lang=2&reg=48",
      isPublic: true,
      sortOrder: 3,
    },
    {
      name: "Sarkhej–Dholera semi-high-speed rail",
      category: "Rail Connectivity",
      status: "APPROVED",
      description:
        "A 134 km double-line corridor between Sarkhej (Ahmedabad) and Dholera, planned for 200 km/h, that the Union Cabinet approved at an estimated ₹20,667 crore. Western Railway has invited bids; operations are targeted for around 2030, with construction expected to start after the contract is awarded.",
      source: "Indian Express; Times of India (Ahmedabad)",
      sourceUrl: "https://indianexpress.com/article/business/cabinet-okays-134-km-semi-high-speed-rail-line-between-ahmedabad-dholera-10687824/",
      isPublic: true,
      sortOrder: 4,
    },
    {
      name: "Crystal Matrix GaN semiconductor and display facility",
      category: "Semiconductor & Industry",
      status: "APPROVED",
      description:
        "A ₹3,068 crore facility for gallium-nitride wafers and Mini/Micro-LED display modules that the Union Cabinet approved under the India Semiconductor Mission in May 2026. Construction status has not been confirmed.",
      source: "PIB / PMO (5 May 2026); Indian Express (6 May 2026)",
      isPublic: true,
      sortOrder: 5,
    },
    {
      name: "Bhimnath–Dholera freight rail link",
      category: "Rail Connectivity",
      status: "PROPOSED",
      description:
        "A planned 23 km feeder line, reported at ₹446 crore, meant to connect Dholera SIR to the existing rail network. It is a planned project and is not operational.",
      source: "Press Information Bureau (2026)",
      isPublic: true,
      sortOrder: 6,
    },
  ],
  connectivityHighlights: [
    { destination: "Ahmedabad", destinationCategory: "City", distanceKm: 70, approxTravelTime: "45 mins", travelMode: "Drive", route: "Road, as shown on the supplied map", source: "Dholera SIR reference deck (supplied map)", isPublic: true, sortOrder: 0 },
    { destination: "Bhavnagar", destinationCategory: "City", distanceKm: 35, approxTravelTime: "30 mins", travelMode: "Drive", route: "Road, as shown on the supplied map", source: "Dholera SIR reference deck (supplied map)", isPublic: true, sortOrder: 1 },
    { destination: "Vadodara", destinationCategory: "City", distanceKm: 130, approxTravelTime: "137 mins", travelMode: "Drive", route: "Road, as shown on the supplied map", source: "Dholera SIR reference deck (supplied map)", isPublic: true, sortOrder: 2 },
    { destination: "Rajkot", destinationCategory: "City", distanceKm: 170, approxTravelTime: "200 mins", travelMode: "Drive", route: "Road, as shown on the supplied map", source: "Dholera SIR reference deck (supplied map)", isPublic: true, sortOrder: 3 },
    { destination: "Surat", destinationCategory: "City", distanceKm: 280, approxTravelTime: "250 mins", travelMode: "Drive", route: "Road, as shown on the supplied map", source: "Dholera SIR reference deck (supplied map)", isPublic: true, sortOrder: 4 },
  ],
  buyerConsiderations: [
    {
      title: "Check the survey number against the approved layout and clearances",
      category: "Title & Documentation",
      description:
        "Some land in the region may face Coastal Regulation Zone limits or need additional permissions. Match the plot's survey number with the approved layout plan and the applicable clearances before you commit.",
      importance: "Mandatory Due Diligence",
    },
    {
      title: "The Activation Area is only a small part of the SIR",
      category: "Market Context",
      description:
        "The 22.54 sq km Activation Area is the first pocket planned for early infrastructure. It is a small part of the roughly 920 sq km region, and the larger figure is a planning boundary, not built-up land.",
      importance: "Important",
    },
  ],
  faq: [
    {
      question: "What is Dholera SIR?",
      answer:
        "Dholera Special Investment Region (SIR) is a government-planned industrial and urban region in Ahmedabad district, Gujarat, covering about 920 sq km across 22 notified villages. It is administered by the Dholera Special Investment Regional Development Authority (DSIRDA) and is part of the Delhi–Mumbai Industrial Corridor programme.",
    },
    {
      question: "What is the Activation Area in Dholera?",
      answer:
        "The Activation Area is the 22.54 sq km pocket of Dholera SIR chosen for the first phase of infrastructure such as roads, water, sewage and power. It is only a small part of the full region, so it should not be confused with the 920 sq km boundary.",
    },
    {
      question: "Are the industrial projects around Dholera already operating?",
      answer:
        "No, they are at different stages. The Tata Power 300 MW solar project (April 2022) and ReNew's solar manufacturing plant are operating, the Tata Electronics semiconductor fab and the airport are under construction, the Crystal Matrix facility and the Sarkhej–Dholera rail line are approved, and some projects are only announced or at MoU stage. The infrastructure section above gives the stage and source for each.",
    },
  ],
  seo: {
    metaTitle: "Plots in Dholera, Gujarat | Ratiwal Dream Estates",
    metaDescription:
      "Dholera, Gujarat: what is operational, approved or still planned in Dholera SIR, with sources, and plots for sale at Happy Greenova City.",
    canonicalUrl: `${SITE}/locations/dholera`,
    noIndex: false,
    noFollow: false,
  },
  publicationStatus: "DRAFT",
  verificationStatus: "UNVERIFIED",
  featured: false,
  sortOrder: 50,
};

// ---------------------------------------------------------------- Property
const propertyId = new Types.ObjectId();
const sqFts = plotData.plots.map((p) => sqYdToSqFt(p.sqYd));
const propertyDoc = (locationId: Types.ObjectId) => ({
  _id: propertyId,
  title: "Happy Greenova City",
  slug: "happy-greenova-city",
  shortDescription:
    "Plotted township by Happy Group at Village Pipli, Dholera, Gujarat. The developer's marketing layout shows plots P-1 to P-215 from 100 to 271.92 Sq. Yds. Price on request.",
  fullDescription:
    "Happy Greenova City is a plotted township by Happy Group at Village Pipli, Taluka Dholera, District Ahmedabad, Gujarat. It is our first listing in Gujarat. The developer's marketing layout numbers its plots P-1 to P-215. Most plots follow four standard sizes (20 × 50 ft, 20 × 45 ft, 25 × 50 ft and 25 × 55 ft); the rest have individual sizes between about 138 and 272 Sq. Yds, listed in the plot table.\n\nThe layout shows internal roads of 9 m and 18 m width (7.5 m at one location), garden areas, and a river along one edge of the site. The layout and the plot sizes are as supplied by the developer. Ask our team for the approved layout, the RERA registration details and the title documents for the plots that interest you, and visit the site before you decide.",
  propertyType: "RESIDENTIAL_PLOT",
  inventoryMode: "PLOT_INVENTORY",
  listingStatus: "AVAILABLE",
  publicationStatus: "DRAFT",
  verificationStatus: "UNVERIFIED",
  locationId,
  locality: "Pipli",
  address: "Village Pipli, Ta. Dholera, Dist. Ahmedabad, Gujarat",
  sourceType: "DEVELOPER",
  developerOrOwnerName: "Happy Group",
  featured: false,
  sortOrder: 50,
  pricing: { currency: "INR", priceVisibility: "ON_REQUEST" },
  area: { minimumAreaSqFt: Math.min(...sqFts), maximumAreaSqFt: Math.max(...sqFts), displayUnitPreference: "SQ_YD" },
  highlights: [
    "Plot sizes from 100 to 271.92 Sq. Yds on the developer's marketing layout",
    "Internal roads of 9 m and 18 m width as shown on the layout",
    "Village Pipli, Taluka Dholera, District Ahmedabad",
  ],
  masterplan: {
    title: "Marketing Layout Plan: Happy Greenova City",
    fileUrl: layout.url,
    imageUrl: layout.url,
  },
  rera: { applicable: true, status: "PENDING_VERIFICATION", notes: "Gujarat RERA registration number not yet supplied. Nothing is claimed publicly until it is." },
  media: [gate, layout].map((m, i) => ({
    type: "IMAGE",
    url: m.url,
    storagePublicId: m.fileId,
    provider: "imagekit",
    altText: m.altText,
    caption: m.caption,
    width: m.width,
    height: m.height,
    sortOrder: i,
    isPrimary: i === 0,
    publicationStatus: "ACTIVE",
  })),
  documents: [],
  seo: {
    metaTitle: "Happy Greenova City | Plots in Dholera, Gujarat",
    metaDescription: "Happy Greenova City, Dholera, Gujarat: plots from 100 to 271.92 Sq. Yds. Price on request. View the layout and book a free site visit.",
    canonicalUrl: `${SITE}/properties/happy-greenova-city`,
    ogImageUrl: gate.url,
    noIndex: false,
    noFollow: false,
  },
});

const plotDocs = plotData.plots.map((p, i) => {
  const d = plotData.dims[String(p.sqYd)];
  return {
    propertyId,
    plotNumber: `P-${p.n}`,
    label: `${p.sqYd} Sq. Yds Residential Plot`,
    ...(d ? { widthFeet: d.widthFeet, lengthFeet: d.lengthFeet } : {}),
    areaSqFt: sqYdToSqFt(p.sqYd),
    cornerPlot: false,
    status: "ON_REQUEST",
    publiclyVisible: true,
    sortOrder: i + 1,
  };
});

const mediaAssetDocs = [
  { m: gate, purpose: "PROPERTY_HERO", primary: true, order: 0 },
  { m: layout, purpose: "MASTERPLAN", primary: false, order: 1 },
].map(({ m, purpose, primary, order }) => ({
  ownerType: "PROPERTY",
  ownerId: propertyId,
  assetCategory: "IMAGE",
  purpose,
  provider: "imagekit",
  providerFileId: m.fileId,
  providerKey: m.filePath,
  publicUrl: m.url,
  access: "PUBLIC",
  originalFilename: m.originalFilename,
  safeDisplayName: m.safeDisplayName,
  mimeType: "image/webp",
  extension: "webp",
  sizeBytes: m.sizeBytes,
  width: m.width,
  height: m.height,
  status: "READY",
  altText: m.altText,
  caption: m.caption,
  sortOrder: order,
  isPrimary: primary,
  uploadedBy: "SYSTEM_SEED",
  uploadedByEmail: UPLOADER_EMAIL,
  uploadedAt: new Date(),
}));

async function main() {
  const dbName = process.env.MONGODB_DB_NAME || DB_NAME;
  if (dbName !== DB_NAME) throw new Error(`Refusing to run: database is "${dbName}", expected "${DB_NAME}"`);
  await mongoose.connect(process.env.MONGODB_URI!, { dbName });
  console.log(`${APPLY ? "APPLY" : "DRY RUN"} on database ${mongoose.connection.name}\n`);

  const existingLoc = await Location.findOne({ slug: "dholera" }).select("_id").lean();
  const existingProp = await Property.findOne({ slug: "happy-greenova-city" }).select("_id").lean();
  const locId = (existingLoc?._id as Types.ObjectId | undefined) ?? new Types.ObjectId();

  // Validate everything (runs schema + pre-validate hooks) without writing.
  const problems: string[] = [];
  const check = async (label: string, doc: mongoose.Document) => {
    try { await doc.validate(); } catch (e) { problems.push(`${label}: ${(e as Error).message}`); }
  };
  await check("Location", new Location({ _id: locId, ...locationDoc } as never));
  await check("Property", new Property(propertyDoc(locId) as never));
  for (const p of plotDocs) await check(`PlotOption ${p.plotNumber}`, new PlotOption(p as never));
  for (const m of mediaAssetDocs) await check(`MediaAsset ${m.originalFilename}`, new MediaAsset(m as never));

  const existingPlots = existingProp ? await PlotOption.countDocuments({ propertyId: existingProp._id }) : 0;
  console.log(`Location   dholera                 : ${existingLoc ? "EXISTS, skip" : "INSERT"}`);
  console.log(`Property   happy-greenova-city     : ${existingProp ? "EXISTS, skip" : "INSERT (DRAFT, UNVERIFIED)"}`);
  console.log(`PlotOption ${plotDocs.length} docs (P-137 and P-192 excluded) : ${existingProp ? `${existingPlots} already exist, skip` : "INSERT"}`);
  console.log(`MediaAsset ${mediaAssetDocs.length} docs                  : ${existingProp ? "skip" : "INSERT"}`);
  const sizes = new Set(plotData.plots.map((p) => p.sqYd));
  console.log(`\nplots: ${plotDocs.length}, distinct sizes: ${sizes.size}, area ${propertyDoc(locId).area.minimumAreaSqFt}-${propertyDoc(locId).area.maximumAreaSqFt} sq ft`);
  console.log(`plots with ft dimensions: ${plotDocs.filter((p) => "widthFeet" in p).length}; status ON_REQUEST; no price, no facing`);
  console.log(`location: ${locationDoc.infrastructureHighlights.length} infrastructure items, ${locationDoc.connectivityHighlights.length} connectivity, ${locationDoc.faq.length} FAQs`);
  console.log(`sample plot: ${JSON.stringify(plotDocs[1])}`);
  if (problems.length) {
    console.log(`\nVALIDATION PROBLEMS (${problems.length}):`);
    problems.slice(0, 15).forEach((p) => console.log(" - " + p));
    process.exitCode = 1;
    return;
  }
  console.log("\nAll documents pass schema validation.");
  if (!APPLY) { console.log("Dry run only: nothing written. Re-run with --apply."); return; }
  if (existingLoc && existingProp) { console.log("Nothing to insert."); return; }

  // ---- backup, then insert
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const dir = resolve(process.cwd(), `backups/happy-greenova-${stamp}`);
  mkdirSync(dir, { recursive: true });
  for (const [name, model] of [["locations", Location], ["properties", Property], ["plotoptions", PlotOption], ["mediaassets", MediaAsset]] as const) {
    const all = await (model as mongoose.Model<unknown>).find({}).lean();
    writeFileSync(join(dir, `${name}-before.json`), JSON.stringify(all));
    console.log(`backup: ${name} (${all.length} docs)`);
  }
  const created: Record<string, unknown> = { database: dbName, createdAt: new Date().toISOString(), locationId: null, propertyId: null };
  if (!existingLoc) { await Location.create({ _id: locId, ...locationDoc } as never); created.locationId = String(locId); }
  if (!existingProp) {
    await Property.create(propertyDoc(locId) as never);
    created.propertyId = String(propertyId);
    await PlotOption.insertMany(plotDocs as never[]);
    await MediaAsset.insertMany(mediaAssetDocs as never[]);
  }
  writeFileSync(join(dir, "created.json"), JSON.stringify(created, null, 2));
  console.log(`\nInserted. Rollback ids saved in ${dir}\\created.json`);
  console.log("Rollback: npx tsx scripts/rollback-happy-greenova.ts   (dry run)  /  --apply");
}

main()
  .catch((e) => { console.error("FAILED:", e instanceof Error ? e.message : e); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());

void existsSync;
