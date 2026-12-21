import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const LOGO_PATH = path.join(ROOT, 'public', 'images', 'crossfire-logo.png');
const PUBLIC_DIR = path.join(ROOT, 'public');

/**
 * Pack one or more PNG buffers into a standard multi-size .ico file.
 * Modern browsers and Windows/macOS support PNG-compressed frames inside ICO.
 */
function buildIco(pngFrames) {
  const count = pngFrames.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: ICO
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  let offset = 6 + count * 16;

  for (const { size, buffer } of pngFrames) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngFrames.map((f) => f.buffer)]);
}

async function generate() {
  // Trim outer whitespace and crop the iconic house + cross + green rays emblem above "CROSSFIRE"
  const trimmed = await sharp(LOGO_PATH)
    .trim({ threshold: 10 })
    .toBuffer({ resolveWithObject: true });

  const emblemHeight = Math.min(380, trimmed.info.height);
  const emblem = await sharp(trimmed.data)
    .extract({ left: 0, top: 0, width: trimmed.info.width, height: emblemHeight })
    .trim({ threshold: 10 })
    .toBuffer({ resolveWithObject: true });

  // Fit emblem generously in the upper half of the 512x512 master canvas
  const masterSize = 512;
  const emblemResized = await sharp(emblem.data)
    .resize({
      width: 432,
      height: 220,
      fit: 'inside',
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer({ resolveWithObject: true });

  const left = Math.round((masterSize - emblemResized.info.width) / 2);
  const top = 106;

  // Rounded badge SVG background with bold "CF" monogram below the roofline emblem
  const badgeBgSvg = Buffer.from(`
    <svg width="${masterSize}" height="${masterSize}" viewBox="0 0 ${masterSize} ${masterSize}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1a3150"/>
          <stop offset="35%" stop-color="#4ea82a"/>
          <stop offset="65%" stop-color="#34d32e"/>
          <stop offset="100%" stop-color="#1a3150"/>
        </linearGradient>
        <clipPath id="cardClip">
          <rect x="8" y="8" width="496" height="496" rx="104" ry="104"/>
        </clipPath>
      </defs>
      <g clip-path="url(#cardClip)">
        <rect x="0" y="0" width="${masterSize}" height="${masterSize}" fill="#ffffff"/>
        <text x="256" y="416" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="178" font-weight="700" letter-spacing="4">
          <tspan fill="#1a3150">C</tspan><tspan fill="#6b7684">F</tspan>
        </text>
        <rect x="0" y="468" width="${masterSize}" height="44" fill="url(#accent)"/>
      </g>
      <rect x="14" y="14" width="484" height="484" rx="98" ry="98" fill="none" stroke="#1a3150" stroke-width="20"/>
    </svg>
  `);

  // Solid square background for Apple Touch Icon (iOS applies its own mask)
  const appleBgSvg = Buffer.from(`
    <svg width="${masterSize}" height="${masterSize}" viewBox="0 0 ${masterSize} ${masterSize}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1a3150"/>
          <stop offset="35%" stop-color="#4ea82a"/>
          <stop offset="65%" stop-color="#34d32e"/>
          <stop offset="100%" stop-color="#1a3150"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="${masterSize}" height="${masterSize}" fill="#ffffff"/>
      <rect x="0" y="0" width="${masterSize}" height="20" fill="#1a3150"/>
      <text x="256" y="416" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="178" font-weight="700" letter-spacing="4">
        <tspan fill="#1a3150">C</tspan><tspan fill="#6b7684">F</tspan>
      </text>
      <rect x="0" y="472" width="${masterSize}" height="40" fill="url(#accent)"/>
    </svg>
  `);

  const masterBadge = await sharp(badgeBgSvg)
    .composite([{ input: emblemResized.data, left, top }])
    .png()
    .toBuffer();

  const masterApple = await sharp(appleBgSvg)
    .composite([{ input: emblemResized.data, left, top }])
    .png()
    .toBuffer();

  // Save PNG sizes
  const outputs = [
    { file: 'icon-512.png', size: 512, source: masterBadge },
    { file: 'icon-192.png', size: 192, source: masterBadge },
    { file: 'favicon-48x48.png', size: 48, source: masterBadge },
    { file: 'favicon-32x32.png', size: 32, source: masterBadge },
    { file: 'favicon-16x16.png', size: 16, source: masterBadge },
    { file: 'apple-touch-icon.png', size: 180, source: masterApple },
  ];

  const icoFrames = [];

  for (const out of outputs) {
    const buf =
      out.size === masterSize
        ? out.source
        : await sharp(out.source)
            .resize(out.size, out.size, { kernel: sharp.kernel.lanczos3 })
            .png()
            .toBuffer();

    await fs.writeFile(path.join(PUBLIC_DIR, out.file), buf);
    if (out.size === 16 || out.size === 32 || out.size === 48) {
      icoFrames.push({ size: out.size, buffer: buf });
    }
  }

  // Sort ICO frames smallest to largest and write public/favicon.ico
  icoFrames.sort((a, b) => a.size - b.size);
  const icoBuffer = buildIco(icoFrames);
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer);

  console.log('Generated favicon suite in public/: favicon.ico, favicon-16x16.png, favicon-32x32.png, favicon-48x48.png, apple-touch-icon.png, icon-192.png, icon-512.png');
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
