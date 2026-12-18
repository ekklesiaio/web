// Exports every SVG in a folder to a PNG at the SVG's own size, beside it or in an output folder.
// Needs pnpm install, so sharp resolves from the workspace. Paths are relative to where you run it:
//   node docs/design/brand/render-png.mjs docs/design/brand/social
//   node docs/design/brand/render-png.mjs docs/design/brand/icons /tmp/icons   (icons keep no PNGs here)
// Text is drawn with the fonts installed on this machine (Figtree and Newsreader), so install
// them first or the PNGs fall back to Georgia and the system sans.
import { mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

// sharp comes with Next (it powers /_next/image), so resolve it through next.
const fromApp = createRequire(new URL("../../../apps/members/package.json", import.meta.url));
const sharp = createRequire(fromApp.resolve("next/package.json"))("sharp");
const dir = process.argv[2];
const outDir = process.argv[3] ?? dir;

if (!dir) {
  console.error("Usage: node docs/design/brand/render-png.mjs <folder> [out-folder]");
  process.exit(2);
}

mkdirSync(outDir, { recursive: true });

for (const file of readdirSync(dir).filter((name) => name.endsWith(".svg"))) {
  const out = path.join(outDir, file.replace(/\.svg$/, ".png"));

  await sharp(path.join(dir, file), { density: 72 }).png({ compressionLevel: 9 }).toFile(out);
  console.log(out);
}
