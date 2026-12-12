/**
 * One-time asset build: WebP screenshots, PDFs, the Bay Area map, and the social image.
 * Source files are not committed. Re-run with SOURCE_DIR pointed at the materials folder.
 *
 *   SOURCE_DIR=/path/to/materials npm run optimize-images
 */
import { mkdir, copyFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = process.env.SOURCE_DIR ?? "/tmp/site-materials";

const images = [
  ["sfo-last-transit/images/dashboard_render_live_screenshot.png", "public/media/last-connection/dashboard.webp", 1600],
  ["sfo-last-transit/images/nb_berkeley_decision_cell19_1.png", "public/media/last-connection/decision.webp", 1600],
  ["sfo-last-transit/images/report_page-3.png", "public/media/last-connection/report-models.webp", 1400],
  ["beatbase/images/hi_v2-01.png", "public/media/beatbase/title.webp", 1600],
  ["beatbase/images/hi_eerov-1.png", "public/media/beatbase/eer.webp", 2000],
  ["beatbase/images/hi_v2-06.png", "public/media/beatbase/mysql.webp", 1600],
  ["beatbase/images/hi_v2-08.png", "public/media/beatbase/engagement.webp", 1600],
  ["sfpark/images/branch_yuhao_model_metrics_comparison.png", "public/media/sfpark/metrics.webp", 1600],
  ["sfpark/images/nb_jerry_parking_eda_cell43_3.png", "public/media/sfpark/time-of-day.webp", 1400],
  ["sfpark/images/model_diagrams_screenshot.png", "public/media/sfpark/diagrams.webp", 1600],
  ["sfpark/images/dashboard_streamlit_local_top.png", "public/media/sfpark/dashboard.webp", 1400],
  ["drozyai/images/dashboard_local_gx10_branch.png", "public/media/drozyai/dashboard.webp", 1600],
  ["drozyai/images/Hackathon_report_person_3_page-3.png", "public/media/drozyai/metrics.webp", 1400],
  ["calgorithms/images/app_local_picks.png", "public/media/gift-circles/picks.webp", 1600],
  ["calgorithms/images/box_screens/calendar-desktop.png", "public/media/gift-circles/calendar.webp", 1600],
  ["calgorithms/images/app_local_card.png", "public/media/gift-circles/card.webp", 1400],
  ["calgorithms/images/app_local_data.png", "public/media/gift-circles/data.webp", 1400],
];

const pdfs = [
  ["sfo-last-transit/docs/IEOR242A_Last_Connection_Final_Report.pdf", "public/docs/ieor242a-last-connection-report.pdf"],
  ["beatbase/docs/BeatBase_FinalPresentation_V2.pdf", "public/docs/beatbase-final-presentation.pdf"],
  ["beatbase/docs/BeatBase_EER_Overview.pdf", "public/docs/beatbase-eer-overview.pdf"],
  ["drozyai/docs/Hackathon_report_person_3.pdf", "public/docs/drozyai-project-report.pdf"],
];

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function writeWebp(input, output, width) {
  await mkdir(path.dirname(output), { recursive: true });
  const image = sharp(input).rotate().resize({ width, withoutEnlargement: true });
  await image.webp({ quality: 76, effort: 5 }).toFile(output);
  const meta = await sharp(output).metadata();
  console.log(`${path.relative(root, output)} ${meta.width}x${meta.height} ${meta.size ?? ""}`);
}

function project(lat, lon, zoom) {
  const scale = 2 ** zoom * 256;
  const x = ((lon + 180) / 360) * scale;
  const latRad = (lat * Math.PI) / 180;
  const y = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * scale;
  return { x, y };
}

async function fetchTile(zoom, x, y) {
  const url = `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
  const response = await fetch(url, {
    headers: {
      "User-Agent": "isaacoliva.io static map build (one-time, educational)",
      Accept: "image/png",
    },
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

async function buildMap() {
  const zoom = 11;
  const x0 = 326;
  const y0 = 789;
  const cols = 4;
  const rows = 5;
  const tiles = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const buffer = await fetchTile(zoom, x0 + col, y0 + row);
      tiles.push({ input: buffer, left: col * 256, top: row * 256 });
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  const mosaic = await sharp({
    create: { width: cols * 256, height: rows * 256, channels: 3, background: "#e7edf2" },
  })
    .composite(tiles)
    .png()
    .toBuffer();

  const originX = x0 * 256;
  const originY = y0 * 256;
  const places = {
    berkeley: project(37.8715, -122.2727, zoom),
    sf: project(37.7749, -122.4194, zoom),
    oakland: project(37.8044, -122.2712, zoom),
    sfo: project(37.6213, -122.379, zoom),
  };
  const left = 200;
  const top = 340;
  const size = 780;
  const local = Object.fromEntries(
    Object.entries(places).map(([name, point]) => [
      name,
      { x: Math.round(point.x - originX - left), y: Math.round(point.y - originY - top) },
    ]),
  );
  console.log("map points", local);

  const pin = local.berkeley;
  const overlay = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect x="${pin.x - 48}" y="${pin.y - 16}" width="96" height="32" rx="8" fill="#f7f8f6"/>
  <rect x="${pin.x - 214}" y="${pin.y - 22}" width="176" height="46" rx="12" fill="#f7f8f6"/>
  <text x="${pin.x - 202}" y="${pin.y + 9}" fill="#2c2926" font-family="sans-serif" font-size="30" font-weight="700">Berkeley</text>
  <circle cx="${pin.x}" cy="${pin.y}" r="7" fill="#2fbe63" stroke="#ffffff" stroke-width="3"/>
  <text x="14" y="${size - 18}" fill="#5c5854" font-family="sans-serif" font-size="13">© OpenStreetMap</text>
</svg>`;

  const output = path.join(root, "public/media/bay-area.webp");
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(mosaic)
    .extract({ left, top, width: size, height: size })
    .modulate({ saturation: 0.12, brightness: 1.12 })
    .composite([{ input: Buffer.from(overlay) }])
    .webp({ quality: 78 })
    .toFile(output);
  console.log("public/media/bay-area.webp");
}

async function buildMarks() {
  const og = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#e4e1db"/>
  <rect x="36" y="36" width="1128" height="558" rx="28" fill="#f3f2ee"/>
  <rect x="96" y="150" width="84" height="84" rx="16" fill="#e23b16"/>
  <text x="138" y="202" text-anchor="middle" fill="#fff7f2" font-family="sans-serif" font-size="32" font-weight="650">IO</text>
  <text x="96" y="310" fill="#1c1b19" font-family="sans-serif" font-size="58" font-weight="650">Isaac Oliva-Moreno</text>
  <text x="96" y="372" fill="#5f5b56" font-family="sans-serif" font-size="30">Master of Analytics, UC Berkeley</text>
  <text x="96" y="470" fill="#8a847c" font-family="sans-serif" font-size="24">isaacoliva.io</text>
</svg>`;
  await sharp(Buffer.from(og)).png().toFile(path.join(root, "public/og.png"));

  const icon = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="180" height="180" viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="40" fill="#e23b16"/>
  <text x="90" y="108" text-anchor="middle" fill="#fff7f2" font-family="sans-serif" font-size="72" font-weight="650">IO</text>
</svg>`;
  await sharp(Buffer.from(icon)).png().toFile(path.join(root, "public/apple-touch-icon.png"));
  console.log("public/og.png public/apple-touch-icon.png");
}

async function buildSvgMap() {
  const output = path.join(root, "public/media/bay-area.webp");
  await mkdir(path.dirname(output), { recursive: true });
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="800" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="800" fill="#e7edf2"/>
  <path fill="#f6f4ef" d="M0 0h250c40 80 20 160 50 240 30 70 10 120 40 190 20 50-10 90 20 150v220H0V0Z"/>
  <path fill="#f6f4ef" d="M470 0h330v800H520c-20-80 10-140-20-210-30-70 0-120-30-190-20-60 10-140-20-220C410 80 450 40 470 0Z"/>
  <circle cx="560" cy="250" r="8" fill="#2fbe63" stroke="#fff" stroke-width="3"/>
  <text x="430" y="258" fill="#3c3935" font-family="sans-serif" font-size="40" font-weight="650">Berkeley</text>
  <text x="150" y="430" fill="#6a655f" font-family="sans-serif" font-size="18">San Francisco</text>
  <text x="590" y="360" fill="#6a655f" font-family="sans-serif" font-size="18">Oakland</text>
  <text x="210" y="620" fill="#6a655f" font-family="sans-serif" font-size="16">SFO</text>
</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(output);
  console.log("fallback map written");
}

const sourceReady = await exists(sourceDir);
if (!sourceReady) {
  console.error(`SOURCE_DIR not found (${sourceDir}). Skipping screenshot conversion.`);
} else {
  for (const [from, to, width] of images) {
    await writeWebp(path.join(sourceDir, from), path.join(root, to), width);
  }
  for (const [from, to] of pdfs) {
    const dest = path.join(root, to);
    await mkdir(path.dirname(dest), { recursive: true });
    await copyFile(path.join(sourceDir, from), dest);
    console.log(to);
  }
}

try {
  await buildMap();
} catch (error) {
  console.error("Map tiles failed, using drawn fallback.", error.message);
  await buildSvgMap();
}

await buildMarks();
