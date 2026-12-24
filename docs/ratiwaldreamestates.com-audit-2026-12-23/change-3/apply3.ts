// DRY by default (validates only). APPLY=1 backs up, then saves.
import fs from "node:fs";
import mongoose from "mongoose";
import { Property } from "@/models/Property";
import { Location } from "@/models/Location";
// eslint-disable-next-line
const c = require(process.env.CHANGES!);
async function main() {
  await mongoose.connect(process.env.MONGODB_URI!, { dbName: "ratiwal_dream_estates" });
  const P: any = Property, L: any = Location;
  const raw = { properties: await P.find({}).lean(), locations: await L.find({ slug: { $in: ["ajmer", "kishangarh"] } }).lean() };
  const jobs: any[] = [];
  for (const [M, docs, fn] of [[P, raw.properties, c.property], [L, raw.locations, c.location]] as any[])
    for (const d of docs) { const o = fn(d); if (!o) continue; const doc = await M.findById(d._id); doc.set(o); await doc.validate(); jobs.push([d.slug, doc]); console.log("valid", d.slug, Object.keys(o).join(",")); }
  if (process.env.APPLY === "1") {
    fs.writeFileSync("docs/ratiwaldreamestates.com-audit-2026-12-23/db-backup-before-change-3.json", JSON.stringify(raw, null, 1));
    for (const [slug, doc] of jobs) { await doc.save(); console.log("saved", slug); }
  }
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
