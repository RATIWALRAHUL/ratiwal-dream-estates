/**
 * Generates the site icon set from the REAL header logo mark: the roof-and-pillars
 * symbol inside public/images/brand/ratiwal-logo.svg (the logo visitors see in the
 * site header). Icons are TRANSPARENT (no background colour) except apple-icon.png, which iOS
 * requires to be opaque. The symbol is extracted from that file and rendered as a vector, so
 * the icons stay sharp and use the exact brand blue. The wordmark is dropped because
 * it is unreadable at favicon sizes. Re-run after any logo change:
 *   npx tsx scripts/generate-icons.ts
 *
 * Outputs (Next.js file conventions generate the <link> tags automatically):
 *   src/app/favicon.ico    16/32/48 px (Google needs a multiple of 48px)
 *   src/app/icon.png       512x512
 *   src/app/apple-icon.png 180x180 (opaque white, required by iOS)
 *   public/icon-192.png, public/icon-512.png (web app manifest)
 *   public/images/brand/ratiwal-logo-square.png 1024x1024: the FULL current logo (symbol + wordmark) on
 *   white, used for Organization/publisher `logo` in JSON-LD and as the homepage sitemap image.
 *   (Google reads the site logo from structured data; Search Console has no logo upload.)
 */
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const LOGO_SVG = resolve(root, "public/images/brand/ratiwal-logo.svg");
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

/** Symbol bounds in the logo's coordinate space (roof/pillars) plus a small margin. */
const VIEWBOX = "164 68 118 182";

/** Renders just the symbol (the first <g fill="none" ...> group) with a given stroke width. */
async function symbol(strokeWidth: number): Promise<Buffer> {
  const svg = readFileSync(LOGO_SVG, "utf8");
  const group = svg.match(/<g fill="none"[\s\S]*?<\/g>/)?.[0];
  if (!group) throw new Error("Could not find the symbol group in ratiwal-logo.svg");
  const heavier = group.replace(/stroke-width="[\d.]+"/, `stroke-width="${strokeWidth}"`);
  const doc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">${heavier}</svg>`;
  return sharp(Buffer.from(doc), { density: 1200 }).png().toBuffer();
}

/** Square canvas (transparent by default; `opaque` = white), symbol centred filling `fill` of the side. */
async function square(mark: Buffer, size: number, fill: number, opaque = false): Promise<Buffer> {
  const inner = Math.round(size * fill);
  const resized = await sharp(mark).resize(inner, inner, { fit: "inside", kernel: "lanczos3" }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: opaque ? WHITE : CLEAR } })
    .composite([{ input: resized, gravity: "center" }])
    .png()
    .toBuffer();
}

/** Minimal ICO writer: a directory of PNG-compressed images. */
function ico(images: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.png)]);
}

/** Full current header logo (symbol + wordmark), rasterised, centred on a white square. */
async function squareLogo(): Promise<Buffer> {
  const logo = await sharp(readFileSync(LOGO_SVG), { density: 600 }).resize({ width: 900 }).png().toBuffer();
  return sharp({ create: { width: 1024, height: 1024, channels: 4, background: WHITE } })
    .composite([{ input: logo, gravity: "center" }])
    .png()
    .toBuffer();
}

(async () => {
  const large = await symbol(6); // slightly heavier than the 4.5 in the logo, reads better as an app icon
  const small = await symbol(11); // thick strokes so the thin lines survive at 16-48 px
  const out = (p: string, b: Buffer) => { writeFileSync(resolve(root, p), b); console.log("wrote", p, b.length, "bytes"); };

  out("src/app/icon.png", await square(large, 512, 0.82));
  // Apple renders transparent touch icons on black, so this one stays opaque white.
  out("src/app/apple-icon.png", await square(large, 180, 0.82, true));
  out("public/icon-192.png", await square(large, 192, 0.82));
  out("public/icon-512.png", await square(large, 512, 0.82));
  out("public/images/brand/ratiwal-logo-square.png", await squareLogo());
  out("src/app/favicon.ico", ico([
    { size: 16, png: await square(small, 16, 0.94) },
    { size: 32, png: await square(small, 32, 0.92) },
    { size: 48, png: await square(small, 48, 0.9) },
  ]));
})();
