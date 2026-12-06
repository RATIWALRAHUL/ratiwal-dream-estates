/**
 * Publish (or take offline) Happy Greenova City and its Dholera location.
 *
 *   npx tsx scripts/publish-happy-greenova.ts                         # DRY RUN: shows what would change
 *   npx tsx scripts/publish-happy-greenova.ts --apply --confirm-data-checked
 *   npx tsx scripts/publish-happy-greenova.ts --revert --apply        # back to DRAFT (takes it offline again)
 *
 * RUN THIS ONLY AFTER the code commits that make the page safe for an unverified, non-Rajasthan
 * listing are deployed (the live site reads this same database, so publishing earlier would show the
 * old hard-coded claims such as a default "North" facing and "Dakhil-Kharij Support").
 *
 * What "publish" records: publicationStatus PUBLISHED and publishedAt now on both documents, plus lastVerifiedAt now on the
 * PROPERTY only (a location with a stored lastVerifiedAt prints "data verified" dates on its page, which is not true for
 * Dholera). The model requires lastVerifiedAt for a published property; --confirm-data-checked means "the listing data was
 * checked against the supplied documents". verificationStatus stays UNVERIFIED (no RERA or title
 * verification has happened), which keeps the generic "verified listing" trust copy hidden on the page.
 * Pages are served within the 60-120 s revalidate window; no redeploy is needed (dynamicParams = true).
 */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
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
const REVERT = process.argv.includes("--revert");
const CONFIRMED = process.argv.includes("--confirm-data-checked");

async function main() {
  if ((process.env.MONGODB_DB_NAME || "ratiwal_dream_estates") !== "ratiwal_dream_estates") throw new Error("Wrong database");
  if (APPLY && !REVERT && !CONFIRMED) throw new Error("Publishing needs --confirm-data-checked (see the header of this script).");
  await mongoose.connect(process.env.MONGODB_URI!, { dbName: "ratiwal_dream_estates" });
  console.log(`${APPLY ? "APPLY" : "DRY RUN"} ${REVERT ? "REVERT to DRAFT" : "PUBLISH"}\n`);

  const prop = await Property.findOne({ slug: "happy-greenova-city" });
  const loc = await Location.findOne({ slug: "dholera" });
  if (!prop || !loc) throw new Error("Property or location not found. Run scripts/seed-happy-greenova.ts first.");

  const now = new Date();
  for (const [label, doc] of [["Location dholera", loc], ["Property happy-greenova-city", prop]] as const) {
    console.log(`${label}: ${doc.publicationStatus} -> ${REVERT ? "DRAFT" : "PUBLISHED"}  (verificationStatus stays ${doc.verificationStatus})`);
    doc.publicationStatus = REVERT ? "DRAFT" : "PUBLISHED";
    if (!REVERT) {
      doc.publishedAt = doc.publishedAt ?? now;
      if (doc === prop) doc.lastVerifiedAt = now;
    }
    await doc.validate();
  }
  console.log("\nBoth documents pass validation.");
  if (!APPLY) { console.log("Dry run only: nothing written."); return; }

  const dir = resolve(process.cwd(), `backups/happy-greenova-publish-${now.toISOString().replace(/[:.]/g, "-")}`);
  mkdirSync(dir, { recursive: true });
  const before = {
    location: await Location.findOne({ slug: "dholera" }).lean(),
    property: await Property.findOne({ slug: "happy-greenova-city" }).lean(),
  };
  writeFileSync(join(dir, "before.json"), JSON.stringify(before, null, 2));
  await loc.save();
  await prop.save();
  console.log(`\nDone. Backup of both documents: ${dir}`);
  if (!REVERT) {
    console.log("Live within about 2 minutes:\n  https://www.ratiwaldreamestates.com/properties/happy-greenova-city\n  https://www.ratiwaldreamestates.com/locations/dholera");
    console.log("Take offline again: npx tsx scripts/publish-happy-greenova.ts --revert --apply");
  }
}

main()
  .catch((e) => { console.error("FAILED:", e instanceof Error ? e.message : e); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
