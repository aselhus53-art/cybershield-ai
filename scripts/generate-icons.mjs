#!/usr/bin/env node
/**
 * Generate the CyberShield AI PWA icons (PNG) with zero dependencies.
 *
 * The repository is text-only: binary icons are not committed. CI and the
 * GitHub Pages deploy run this script so the deployed PWA still ships real
 * PNG icons (192/512/maskable/apple-touch/favicons).
 *
 * Usage:
 *   node scripts/generate-icons.mjs [--out <dir>]
 *
 * Default output directory: <repo>/icons
 * Design matches favicon.svg: navy rounded square, teal shield + check.
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outArg = process.argv.indexOf("--out");
const outDir =
  outArg !== -1 && process.argv[outArg + 1]
    ? resolve(process.argv[outArg + 1])
    : join(repoRoot, "icons");

/* ------------------------------------------------------------------ PNG -- */
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++)
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // colour type: RGBA
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* -------------------------------------------------------------- geometry -- */
// All artwork is defined in the 64x64 viewBox of favicon.svg.
function cubic(p0, p1, p2, p3, steps, out) {
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    out.push([
      u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
      u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
    ]);
  }
}

// Shield outline: M32 8 L50 14.5 V29 C50 40.5 42.4 50 32 54
//                 C21.6 50 14 40.5 14 29 V14.5 Z
const SHIELD = [[32, 8], [50, 14.5], [50, 29]];
cubic([50, 29], [50, 40.5], [42.4, 50], [32, 54], 12, SHIELD);
cubic([32, 54], [21.6, 50], [14, 40.5], [14, 29], 12, SHIELD);
SHIELD.push([14, 14.5]);

// Check mark: M23 32.5 L29 38.5 L42 25
const CHECK = [[23, 32.5], [29, 38.5], [42, 25]];

function segmentsOf(points, closed) {
  const segs = [];
  const n = closed ? points.length : points.length - 1;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    const dx = bx - ax;
    const dy = by - ay;
    segs.push([ax, ay, dx, dy, dx * dx + dy * dy]);
  }
  return segs;
}

const SHIELD_SEGS = segmentsOf(SHIELD, true);
const CHECK_SEGS = segmentsOf(CHECK, false);

function distSqToSegs(px, py, segs) {
  let min = Infinity;
  for (let i = 0; i < segs.length; i++) {
    const [ax, ay, dx, dy, lenSq] = segs[i];
    let t = lenSq ? ((px - ax) * dx + (py - ay) * dy) / lenSq : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = ax + t * dx - px;
    const ey = ay + t * dy - py;
    const d = ex * ex + ey * ey;
    if (d < min) min = d;
  }
  return min;
}

function insidePolygon(px, py, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
}

/* ---------------------------------------------------------------- colours -- */
const TEAL = [45, 212, 191];
const SHIELD_FILL = [10, 31, 40];
const BG_TOP = [12, 22, 38];
const BG_BOTTOM = [5, 8, 15];

const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Sample the artwork at viewBox coordinates (x, y).
 * opts: { rounded: boolean, scale: number } — scale shrinks the shield
 * artwork about the centre (maskable safe zone / apple-touch padding).
 * Returns [r, g, b, a] with straight (non-premultiplied) alpha 0..1.
 */
function sample(x, y, { rounded, scale }) {
  // Background
  let bgAlpha = 1;
  if (rounded) {
    const r = 14;
    const qx = Math.max(Math.abs(x - 32) - (32 - r), 0);
    const qy = Math.max(Math.abs(y - 32) - (32 - r), 0);
    if (Math.hypot(qx, qy) > r) bgAlpha = 0;
  }
  if (!bgAlpha) return [0, 0, 0, 0];
  const t = y / 64;
  let rgb = [
    lerp(BG_TOP[0], BG_BOTTOM[0], t),
    lerp(BG_TOP[1], BG_BOTTOM[1], t),
    lerp(BG_TOP[2], BG_BOTTOM[2], t),
  ];
  // Soft teal glow behind the shield.
  const glow = Math.max(0, 1 - Math.hypot(x - 32, y - 30) / 30) ** 2 * 0.16;
  rgb = rgb.map((v, i) => lerp(v, TEAL[i], glow));

  // Shield artwork in scaled coordinates.
  const sx = 32 + (x - 32) / scale;
  const sy = 32 + (y - 32) / scale;
  // Bounding-box early-out keeps large icons fast.
  if (sx > 11 && sx < 53 && sy > 5 && sy < 57) {
    if (insidePolygon(sx, sy, SHIELD)) rgb = SHIELD_FILL.slice();
    if (distSqToSegs(sx, sy, SHIELD_SEGS) <= 2.25) rgb = TEAL.slice();
    if (distSqToSegs(sx, sy, CHECK_SEGS) <= 5.0625) rgb = TEAL.slice();
  }

  return [rgb[0], rgb[1], rgb[2], 1];
}

function render(size, opts) {
  const SS = size <= 64 ? 8 : 3; // supersampling per axis
  const rgba = Buffer.alloc(size * size * 4);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const vx = ((px + (sx + 0.5) / SS) / size) * 64;
          const vy = ((py + (sy + 0.5) / SS) / size) * 64;
          const [sr, sg, sb, sa] = sample(vx, vy, opts);
          r += sr * sa;
          g += sg * sa;
          b += sb * sa;
          a += sa;
        }
      }
      const n = SS * SS;
      const alpha = a / n;
      const i = (py * size + px) * 4;
      if (alpha > 0) {
        rgba[i] = Math.round(r / n / alpha);
        rgba[i + 1] = Math.round(g / n / alpha);
        rgba[i + 2] = Math.round(b / n / alpha);
      }
      rgba[i + 3] = Math.round(alpha * 255);
    }
  }
  return encodePng(size, size, rgba);
}

/* ------------------------------------------------------------------- main -- */
const ICONS = [
  ["icon-192.png", 192, { rounded: true, scale: 1 }],
  ["icon-512.png", 512, { rounded: true, scale: 1 }],
  ["maskable-512.png", 512, { rounded: false, scale: 0.78 }],
  ["apple-touch-icon.png", 180, { rounded: false, scale: 0.92 }],
  ["favicon-32.png", 32, { rounded: true, scale: 1 }],
  ["favicon-16.png", 16, { rounded: true, scale: 1 }],
];

mkdirSync(outDir, { recursive: true });
for (const [name, size, opts] of ICONS) {
  const png = render(size, opts);
  writeFileSync(join(outDir, name), png);
  console.log(`icons/${name} (${size}x${size}, ${png.length} bytes)`);
}

/* ------------------------------------------------- OG image + screenshots --
 * Binary images are generated, never committed (text-only repo). The Pages
 * deploy runs this script, then stages og.png + screenshots/ (see
 * .github/workflows/pages.yml). Artwork: navy gradient + teal shield,
 * matching the LinkedIn banner design (text is in the page meta, not baked
 * into the image, so it stays correct in all three languages). */
function renderWide(width, height, shieldCx, shieldCy, shieldScale) {
  const SS = 2;
  const rgba = Buffer.alloc(width * height * 4);
  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      let r = 0, g = 0, b = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = px + (sx + 0.5) / SS, y = py + (sy + 0.5) / SS;
          const t = y / height;
          let rgb = [lerp(BG_TOP[0], BG_BOTTOM[0], t), lerp(BG_TOP[1], BG_BOTTOM[1], t), lerp(BG_TOP[2], BG_BOTTOM[2], t)];
          const glow = Math.max(0, 1 - Math.hypot(x - shieldCx, y - shieldCy) / (height * 0.55)) ** 2 * 0.22;
          rgb = rgb.map((v, i) => lerp(v, TEAL[i], glow));
          // map pixel into 64x64 shield viewBox centred at (shieldCx, shieldCy)
          const vx = 32 + (x - shieldCx) / shieldScale;
          const vy = 32 + (y - shieldCy) / shieldScale;
          if (vx > 11 && vx < 53 && vy > 5 && vy < 57) {
            if (insidePolygon(vx, vy, SHIELD)) rgb = SHIELD_FILL.slice();
            if (distSqToSegs(vx, vy, SHIELD_SEGS) <= 1.2) rgb = TEAL.slice();
            if (distSqToSegs(vx, vy, CHECK_SEGS) <= 2.6) rgb = TEAL.slice();
          }
          r += rgb[0]; g += rgb[1]; b += rgb[2];
        }
      }
      const i = (py * width + px) * 4, n = SS * SS;
      rgba[i] = Math.round(r / n); rgba[i + 1] = Math.round(g / n); rgba[i + 2] = Math.round(b / n); rgba[i + 3] = 255;
    }
  }
  return encodePng(width, height, rgba);
}
{
  const og = renderWide(1200, 630, 880, 315, 9);
  writeFileSync(join(repoRoot, "og.png"), og);
  console.log(`og.png (1200x630, ${og.length} bytes)`);
  const shotsDir = join(repoRoot, "screenshots");
  mkdirSync(shotsDir, { recursive: true });
  const wide = renderWide(1200, 630, 600, 315, 9);
  writeFileSync(join(shotsDir, "screenshot-wide.png"), wide);
  console.log(`screenshots/screenshot-wide.png (1200x630, ${wide.length} bytes)`);
  const narrow = renderWide(720, 1280, 360, 520, 10);
  writeFileSync(join(shotsDir, "screenshot-narrow.png"), narrow);
  console.log(`screenshots/screenshot-narrow.png (720x1280, ${narrow.length} bytes)`);
}
