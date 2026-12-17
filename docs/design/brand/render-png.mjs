// Exports every SVG in a folder to a PNG beside it, at the SVG's own size.
// Run from web/ after pnpm install, so sharp resolves from the workspace:
//   node docs/design/brand/render-png.mjs docs/design/brand/social
// Text is drawn with the fonts installed on this machine (Figtree and Newsreader), so install
// them first or the PNGs fall back to Georgia and the system sans.
import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

// sharp comes with Next (it powers /_next/image), so resolve it through next.
const fromApp = createRequire(path.join(process.cwd(), "apps/members/package.json"));
const sharp = createRequire(fromApp.resolve("next/package.json"))("sharp");
const dir = process.argv[2];

if (!dir) {
  console.error("Usage: node docs/design/brand/render-png.mjs <folder>");
  process.exit(2);
}

for (const file of readdirSync(dir).filter((name) => name.endsWith(".svg"))) {
  const out = path.join(dir, file.replace(/\.svg$/, ".png"));

  await sharp(path.join(dir, file), { density: 72 }).png({ compressionLevel: 9 }).toFile(out);
  console.log(out);
}
