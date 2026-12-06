/**
 * Undo scripts/seed-happy-greenova.ts: deletes exactly the documents it inserted (ids from the latest
 * backups/happy-greenova-<timestamp>/created.json). Nothing else is touched.
 *
 *   npx tsx scripts/rollback-happy-greenova.ts            # dry run: shows what would be deleted
 *   npx tsx scripts/rollback-happy-greenova.ts --apply    # deletes
 *   npx tsx scripts/rollback-happy-greenova.ts --dir=backups/happy-greenova-<timestamp> [--apply]
 *
 * The before-snapshots (locations-before.json etc.) in the same folder are the full pre-seed export.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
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
const dirArg = process.argv.find((a) => a.startsWith("--dir="));

function latestBackupDir(): string {
  if (dirArg) return resolve(process.cwd(), dirArg.slice(6));
  const root = resolve(process.cwd(), "backups");
  const dirs = readdirSync(root).filter((d) => d.startsWith("happy-greenova-")).sort();
  if (!dirs.length) throw new Error("No backups/happy-greenova-* folder found");
  return join(root, dirs[dirs.length - 1]);
}

async function main() {
  if ((process.env.MONGODB_DB_NAME || "ratiwal_dream_estates") !== "ratiwal_dream_estates") throw new Error("Wrong database");
  const dir = latestBackupDir();
  const file = join(dir, "created.json");
  if (!existsSync(file)) throw new Error(`created.json not found in ${dir}`);
  const created = JSON.parse(readFileSync(file, "utf-8")) as { locationId: string | null; propertyId: string | null };
  await mongoose.connect(process.env.MONGODB_URI!, { dbName: "ratiwal_dream_estates" });
  console.log(`${APPLY ? "APPLY" : "DRY RUN"} rollback using ${dir}\n`);

  const pid = created.propertyId ? new Types.ObjectId(created.propertyId) : null;
  const lid = created.locationId ? new Types.ObjectId(created.locationId) : null;
  const counts = {
    plotoptions: pid ? await PlotOption.countDocuments({ propertyId: pid }) : 0,
    mediaassets: pid ? await MediaAsset.countDocuments({ ownerId: pid }) : 0,
    properties: pid ? await Property.countDocuments({ _id: pid }) : 0,
    locations: lid ? await Location.countDocuments({ _id: lid }) : 0,
  };
  console.log("would delete:", counts);
  if (!APPLY) { console.log("\nDry run only. Re-run with --apply."); return; }
  if (pid) {
    await PlotOption.deleteMany({ propertyId: pid });
    await MediaAsset.deleteMany({ ownerId: pid });
    await Property.deleteOne({ _id: pid });
  }
  if (lid) await Location.deleteOne({ _id: lid });
  console.log("\nDeleted. ImageKit files are untouched (remove them separately if wanted).");
}

main()
  .catch((e) => { console.error("FAILED:", e instanceof Error ? e.message : e); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
