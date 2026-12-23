/**
 * Copies the photos in public/images to ImageKit so next-loader.ts can serve them resized.
 * Run it after adding or replacing a photo there, then commit site-images.json.
 *
 *   npx tsx scripts/upload-site-images.ts            # CHECK (default): exits 1 if a photo is new, changed or removed
 *   npx tsx scripts/upload-site-images.ts --apply    # uploads what is missing and rewrites the manifest
 *
 * The remote name carries a content hash, so a replaced photo gets a new URL and is never served stale.
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join, posix, resolve } from "node:path";
import ImageKit from "imagekit";

const APPLY = process.argv.includes("--apply");
const PUBLIC = resolve(process.cwd(), "public");
const MANIFEST = resolve(process.cwd(), "src/lib/imagekit/site-images.json");
const FOLDERS = ["about", "hero", "insights", "locations", "properties"];
const EXTRA = ["/images/brand/suresh-kumawat.jpg", "/images/brand/suresh-kumawat-cutout.png"];

const photos = FOLDERS.flatMap((folder) =>
  readdirSync(join(PUBLIC, "images", folder), { recursive: true, encoding: "utf-8" })
    .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    .map((file) => `/images/${folder}/${file.replace(/\\/g, "/")}`)
)
  .concat(EXTRA)
  .sort();

async function main() {
  const previous: Record<string, string> = JSON.parse(readFileSync(MANIFEST, "utf-8"));
  const next: Record<string, string> = {};
  for (const path of photos) {
    const hash = createHash("sha256").update(readFileSync(join(PUBLIC, path))).digest("hex").slice(0, 8);
    const ext = extname(path);
    next[path] = `${path.slice("/images".length, -ext.length)}-${hash}${ext}`;
  }

  const pending = photos.filter((path) => previous[path] !== next[path]);
  const removed = Object.keys(previous).filter((path) => !next[path]);
  console.log(`${photos.length} photos, ${pending.length} to upload, ${removed.length} removed locally`);
  for (const path of [...pending, ...removed]) console.log(`  ${path}`);
  if (!APPLY) process.exit(pending.length || removed.length ? 1 : 0);

  process.loadEnvFile(".env.local");
  const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
  });

  for (let i = 0; i < pending.length; i += 5) {
    await Promise.all(
      pending.slice(i, i + 5).map(async (path) => {
        const remote = `/dreamestate/site${next[path]}`;
        const result = await imagekit.upload({
          file: readFileSync(join(PUBLIC, path)),
          fileName: posix.basename(remote),
          folder: posix.dirname(remote),
          useUniqueFileName: false,
          tags: ["dreamestate", "site"],
        });
        if (result.filePath !== remote) throw new Error(`Unexpected remote path for ${path}: ${result.filePath}`);
      })
    );
  }
  // Written only after every upload succeeded, so the loader never points at a missing file.
  writeFileSync(MANIFEST, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`Uploaded ${pending.length}; wrote ${MANIFEST}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
