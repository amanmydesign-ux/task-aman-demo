const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      if (c & 1) c = 0xedb88320 ^ (c >>> 1);
      else c = c >>> 1;
    }
    table[n] = c;
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = data.length;
  const buf = Buffer.alloc(8 + len + 4);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4, 4, 'ascii');
  data.copy(buf, 8);
  const crc = crc32(buf.subarray(4, 8 + len));
  buf.writeUInt32BE(crc, 8 + len);
  return buf;
}

function createPng(width, height, getPixel) {
  const rawData = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowOffset = y * (width * 4 + 1);
    rawData[rowOffset] = 0;
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixel(x, y);
      const pxOffset = rowOffset + 1 + x * 4;
      rawData[pxOffset] = Math.round(Math.max(0, Math.min(255, r)));
      rawData[pxOffset + 1] = Math.round(Math.max(0, Math.min(255, g)));
      rawData[pxOffset + 2] = Math.round(Math.max(0, Math.min(255, b)));
      rawData[pxOffset + 3] = Math.round(Math.max(0, Math.min(255, a)));
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idatData = zlib.deflateSync(rawData);
  const chunks = [
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idatData),
    makeChunk('IEND', Buffer.alloc(0))
  ];
  return Buffer.concat(chunks);
}

// Distance to rounded rectangle
function sdRoundRect(x, y, rx, ry, rw, rh, rad) {
  const cx = rx + rw / 2;
  const cy = ry + rh / 2;
  const dx = Math.abs(x - cx) - (rw / 2 - rad);
  const dy = Math.abs(y - cy) - (rh / 2 - rad);
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - rad;
}

// Distance to line segment
function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  return Math.hypot(dx, dy);
}

function renderIcon(size, isMaskable) {
  return createPng(size, size, (x, y) => {
    const u = x / size;
    const v = y / size;

    // Background: deep navy #0F172A
    let r = 15, g = 23, b = 42, a = 255;

    // Corner radius for non-maskable icons
    if (!isMaskable) {
      const cr = 0.22;
      const dOuter = sdRoundRect(u, v, 0, 0, 1, 1, cr);
      if (dOuter > 0) {
        return [0, 0, 0, 0];
      }
    }

    // Scale coordinates inside safe area
    const scale = isMaskable ? 0.72 : 0.82;
    const offset = (1 - scale) / 2;
    const nx = (u - offset) / scale;
    const ny = (v - offset) / scale;

    // Document / Working Paper sheet
    const docX = 0.22;
    const docY = 0.16;
    const docW = 0.56;
    const docH = 0.68;
    const docRad = 0.06;

    // Document Shadow
    const dShadow = sdRoundRect(nx, ny, docX, docY + 0.03, docW, docH, docRad);
    if (dShadow < 0) {
      r = Math.round(r * 0.7);
      g = Math.round(g * 0.7);
      b = Math.round(b * 0.8);
    }

    // Document Body (Crisp bright white)
    const dDoc = sdRoundRect(nx, ny, docX, docY, docW, docH, docRad);
    if (dDoc <= 0) {
      r = 255;
      g = 255;
      b = 255;

      // Top header bar inside document (Navy blue accent strip)
      if (ny >= docY + 0.02 && ny <= docY + 0.11 && nx >= docX + 0.04 && nx <= docX + docW - 0.04) {
        r = 30;
        g = 58;
        b = 138; // Royal blue #1E3A8A
      }

      // Check rows inside paper
      const lineX1 = docX + 0.08;
      const lineX2 = docX + docW - 0.16;

      // Row 1
      if (ny >= 0.34 && ny <= 0.37 && nx >= lineX1 && nx <= lineX2) {
        r = 203; g = 213; b = 225; // slate-300
      }
      // Row 2
      if (ny >= 0.43 && ny <= 0.46 && nx >= lineX1 && nx <= lineX2 - 0.08) {
        r = 203; g = 213; b = 225;
      }
      // Row 3
      if (ny >= 0.52 && ny <= 0.55 && nx >= lineX1 && nx <= lineX2 - 0.04) {
        r = 203; g = 213; b = 225;
      }
    }

    // Binder Clip at top of paper
    const clipX = 0.38;
    const clipY = 0.12;
    const clipW = 0.24;
    const clipH = 0.08;
    const dClip = sdRoundRect(nx, ny, clipX, clipY, clipW, clipH, 0.03);
    if (dClip <= 0) {
      r = 217;
      g = 119;
      b = 6; // Golden amber #D97706
    }

    // Emerald Green Seal / Badge in bottom right of document
    const sealCx = 0.68;
    const sealCy = 0.68;
    const sealR = 0.19;
    const distSeal = Math.hypot(nx - sealCx, ny - sealCy);

    // Seal Outer Ring / Glow
    if (distSeal <= sealR + 0.025) {
      // White boundary ring
      r = 255; g = 255; b = 255;
    }
    if (distSeal <= sealR) {
      // Emerald fill #10B981
      r = 16;
      g = 185;
      b = 129;

      // Checkmark inside emerald seal
      const p1x = sealCx - 0.09, p1y = sealCy;
      const p2x = sealCx - 0.02, p2y = sealCy + 0.08;
      const p3x = sealCx + 0.10, p3y = sealCy - 0.06;

      const dSeg1 = sdSegment(nx, ny, p1x, p1y, p2x, p2y);
      const dSeg2 = sdSegment(nx, ny, p2x, p2y, p3x, p3y);
      const dCheck = Math.min(dSeg1, dSeg2);

      if (dCheck <= 0.035) {
        r = 255;
        g = 255;
        b = 255;
      }
    }

    return [r, g, b, a];
  });
}

const publicDir = path.resolve(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

console.log('Generating PWA icons...');

// 1. 192x192
const pwa192 = renderIcon(192, false);
fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), pwa192);
console.log('Created pwa-192x192.png');

// 2. 512x512
const pwa512 = renderIcon(512, false);
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), pwa512);
console.log('Created pwa-512x512.png');

// 3. 512x512 maskable (with safe zone margins)
const pwaMaskable = renderIcon(512, true);
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), pwaMaskable);
console.log('Created pwa-maskable-512x512.png');

// 4. Apple Touch Icon 180x180
const appleTouch = renderIcon(180, false);
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), appleTouch);
console.log('Created apple-touch-icon.png');

// 5. Favicon 64x64 PNG saved as favicon.ico & favicon.png
const fav64 = renderIcon(64, false);
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), fav64);
fs.writeFileSync(path.join(publicDir, 'favicon.png'), fav64);
console.log('Created favicon.ico & favicon.png');

// 6. Scalable SVG icon
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect width="512" height="512" rx="112" fill="#0F172A" />
  <rect x="110" y="80" width="292" height="352" rx="24" fill="#FFFFFF" filter="drop-shadow(0 12px 24px rgba(0,0,0,0.35))" />
  <rect x="134" y="96" width="244" height="42" rx="8" fill="#1E3A8A" />
  <rect x="190" y="60" width="132" height="40" rx="14" fill="#D97706" stroke="#FFFFFF" stroke-width="6" />
  <rect x="144" y="174" width="224" height="18" rx="6" fill="#CBD5E1" />
  <rect x="144" y="222" width="180" height="18" rx="6" fill="#CBD5E1" />
  <rect x="144" y="270" width="140" height="18" rx="6" fill="#CBD5E1" />
  <circle cx="352" cy="352" r="92" fill="#FFFFFF" />
  <circle cx="352" cy="352" r="80" fill="#10B981" />
  <path d="M308 350 L338 382 L396 322" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgContent);
console.log('Created icon.svg');

console.log('All PWA icons generated successfully.');
