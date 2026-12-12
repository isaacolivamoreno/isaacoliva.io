// Rebuilds public/og.png: the link preview card with the hand-drawn io favicon.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Tile that holds the icon, left aligned with the text at x = 96.
const tile = { x: 96, y: 124, size: 116, radius: 26 };
const inset = 14; // padding between the tile edge and the drawing

const card = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#e4e1db"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="#f3f2ee"/>
  <rect x="${tile.x}" y="${tile.y}" width="${tile.size}" height="${tile.size}" rx="${tile.radius}" fill="#ffffff" stroke="#dcd8d0" stroke-width="2"/>
  <text x="96" y="310" fill="#1c1b19" font-family="sans-serif" font-size="58" font-weight="650">Isaac Oliva-Moreno</text>
  <text x="96" y="372" fill="#5f5b56" font-family="sans-serif" font-size="30">Master of Analytics, UC Berkeley</text>
  <text x="96" y="470" fill="#8a847c" font-family="sans-serif" font-size="24">isaacoliva.io</text>
</svg>`;

const svg = await readFile(path.join(root, "public/favicon.svg"));
// Render the vector logo large, trim to the drawing, then fit it inside the tile.
const logoRaw = await sharp(svg, { density: 300 }).png().toBuffer();
const logoTrimmed = await sharp(logoRaw).trim({ threshold: 10 }).png().toBuffer();
const box = tile.size - inset * 2;
const logo = await sharp(logoTrimmed)
  .resize(box, box, { fit: "inside", kernel: "lanczos3" })
  .png()
  .toBuffer();
const meta = await sharp(logo).metadata();

await sharp(Buffer.from(card))
  .composite([
    {
      input: logo,
      left: Math.round(tile.x + (tile.size - meta.width) / 2),
      top: Math.round(tile.y + (tile.size - meta.height) / 2),
    },
  ])
  .png()
  .toFile(path.join(root, "public/og.png"));
console.log("public/og.png", meta.width, meta.height);
