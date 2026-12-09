/**
 * Repoints two broken masterplan (layout map) URLs to files that already exist in /public.
 *
 *   bhumija-green-block-a         masterplan on cdn.prod.website-files.com -> 403 for every visitor (hotlink-blocked)
 *   riyasat-heritage-extension    masterplan on cdn.prod.website-files.com -> 403 for every visitor (hotlink-blocked)
 * The same layout images are already listed in each property's `media` array as local /images/properties/ files,
 * so this only aligns `masterplan` with them. Nothing is deleted and no file is uploaded.
 *
 * NOT included on purpose:
 *   happy-business-park  its masterplan is on ImageKit and returns 400 "ELIMIT - Exceeds image resolution limit of 25.0 MP"
 *                        (7680x4320 = 33 MP). The local file public/images/properties/happy-business-park-layout.webp is NOT a
 *                        layout map (it is a 3D render of an entrance gate), so it must not be used as one. The owner has to
 *                        supply the real layout (under 25 MP) first.
 *
 * OWNER CHECK for bhumija-green-block-a: the layout map in public/images/properties/bhumija-green-block-a-layout.webp is headed
 * "BHUMIJA GREEN, Village Nindar, Teh. Rampura Dabri, RERA RAJ/P/2025/4536", while the property page says Sikar Road and
 * RERA RAJ/P/2025/4362. Confirm which registration belongs to Block A before this goes live.
 *
 * DRY RUN by default. Writes only with --apply. This script touches the database named in .env.local.
 *
 *   npx tsx --env-file=.env.local --conditions=react-server scripts/fix-masterplan-urls.ts
 *   npx tsx --env-file=.env.local --conditions=react-server scripts/fix-masterplan-urls.ts --apply
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { connectToDatabase } from "@/lib/db/mongoose";
import { Property } from "@/models/Property";

const TARGETS: Record<string, string> = {
  "bhumija-green-block-a": "/images/properties/bhumija-green-block-a-layout.webp",
  "riyasat-heritage-extension": "/images/properties/riyasat-heritage-extension-layout.jpg",
};

async function main() {
  const apply = process.argv.includes("--apply");
  await connectToDatabase();
  let changed = 0;

  for (const [slug, path] of Object.entries(TARGETS)) {
    if (!existsSync(join(process.cwd(), "public", path))) {
      console.error(`SKIP ${slug}: public${path} does not exist`);
      continue;
    }
    const doc = await Property.findOne({ slug });
    if (!doc) {
      console.error(`SKIP ${slug}: property not found`);
      continue;
    }
    const mp = doc.masterplan;
    if (!mp) {
      console.error(`SKIP ${slug}: property has no masterplan block`);
      continue;
    }
    if (mp.imageUrl === path && mp.fileUrl === path) {
      console.log(`OK   ${slug}: already ${path}`);
      continue;
    }
    console.log(`${apply ? "SET " : "WOULD SET"} ${slug}\n   imageUrl: ${mp.imageUrl}\n   fileUrl : ${mp.fileUrl}\n   -> both = ${path}`);
    changed++;
    if (apply) {
      mp.imageUrl = path;
      mp.fileUrl = path;
      doc.markModified("masterplan");
      await doc.save();
    }
  }

  console.log(apply ? `Done. Updated ${changed} propert${changed === 1 ? "y" : "ies"}.` : `Dry run. ${changed} propert${changed === 1 ? "y" : "ies"} would change. Re-run with --apply to write.`);
  process.exit(0);
}

main().catch((e) => {
  console.error("ERR", e.message);
  process.exit(1);
});
