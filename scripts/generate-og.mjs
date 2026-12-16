import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'og');
const BLOG_OUT_DIR = path.join(OUT_DIR, 'blog');
const LOGO_PATH = path.join(ROOT, 'public', 'images', 'crossfire-logo.png');
const KEYS_PATH = path.join(ROOT, 'public', 'images', 'contact-keys.png');

const WIDTH = 1200;
const HEIGHT = 630;

function escapeXml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function truncateAtWord(text, maxChars) {
  if (text.length <= maxChars) return text;
  const sliced = text.slice(0, maxChars - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const clean = lastSpace > maxChars * 0.5 ? sliced.slice(0, lastSpace) : sliced;
  return `${clean.replace(/[,;:\-—\s]+$/, '')}…`;
}

function wrapText(text, maxCharsPerLine, maxLines) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let index = 0;

  while (index < words.length && lines.length < maxLines) {
    const isLastLine = lines.length === maxLines - 1;
    if (isLastLine) {
      const remainder = words.slice(index).join(' ');
      lines.push(truncateAtWord(remainder, maxCharsPerLine));
      break;
    }

    let current = words[index];
    index += 1;
    while (index < words.length && `${current} ${words[index]}`.length <= maxCharsPerLine) {
      current = `${current} ${words[index]}`;
      index += 1;
    }
    lines.push(current);
  }

  return lines;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rawVal] = kv;
    let val = rawVal.trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return data;
}

async function prepareLogoTile(maxWidth, maxHeight) {
  const trimmedLogo = await sharp(LOGO_PATH)
    .trim({ threshold: 10 })
    .resize({ width: maxWidth, height: maxHeight, fit: 'inside' })
    .png()
    .toBuffer();

  const meta = await sharp(trimmedLogo).metadata();
  return {
    buffer: trimmedLogo,
    width: meta.width ?? maxWidth,
    height: meta.height ?? maxHeight,
  };
}

async function prepareKeysPanel(panelWidth, panelHeight) {
  const cropped = await sharp(KEYS_PATH)
    .resize({ width: panelWidth, height: panelHeight, fit: 'cover', position: 'center' })
    .modulate({ brightness: 0.72, saturation: 0.9 })
    .png()
    .toBuffer();

  const maskSvg = Buffer.from(`
    <svg width="${panelWidth}" height="${panelHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0f1e33" stop-opacity="1" />
          <stop offset="32%" stop-color="#0f1e33" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#0f1e33" stop-opacity="0.18" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#fade)" />
    </svg>
  `);

  return sharp(cropped)
    .composite([{ input: maskSvg, top: 0, left: 0 }])
    .png()
    .toBuffer();
}

function buildPageCardSvg({ eyebrow, title, subtitle, footerRight }) {
  const titleLines = wrapText(title, 25, 3);
  const subtitleLines = wrapText(subtitle, 56, 2);

  const titleStartY = titleLines.length === 3 ? 228 : 250;
  const titleLineHeight = 60;
  const subtitleStartY = titleStartY + titleLines.length * titleLineHeight + 20;

  const pillWidth = Math.min(540, Math.max(210, Math.ceil(eyebrow.length * 12.2 + 64)));

  return Buffer.from(`
    <svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f1e33" />
          <stop offset="60%" stop-color="#172c48" />
          <stop offset="100%" stop-color="#1a3150" />
        </linearGradient>
        <linearGradient id="accentRule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1a3150" />
          <stop offset="30%" stop-color="#4ea82a" />
          <stop offset="55%" stop-color="#34d32e" />
          <stop offset="80%" stop-color="#4ea82a" />
          <stop offset="100%" stop-color="#1a3150" />
        </linearGradient>
        <radialGradient id="greenGlow" cx="15%" cy="18%" r="48%">
          <stop offset="0%" stop-color="#4ea82a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#4ea82a" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)" />
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#greenGlow)" />
      <rect x="0" y="0" width="${WIDTH}" height="9" fill="url(#accentRule)" />

      <!-- Eyebrow pill -->
      <rect x="64" y="106" width="${pillWidth}" height="38" rx="19" fill="#4ea82a" fill-opacity="0.18" stroke="#34d32e" stroke-opacity="0.55" stroke-width="1.5" />
      <circle cx="86" cy="125" r="5" fill="#34d32e" />
      <text x="102" y="131" font-family="Helvetica Neue, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="1.6" fill="#d9f9cf">${escapeXml(eyebrow.toUpperCase())}</text>

      <!-- Headline -->
      ${titleLines
        .map(
          (line, idx) =>
            `<text x="64" y="${titleStartY + idx * titleLineHeight}" font-family="Georgia, Times New Roman, serif" font-size="50" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`
        )
        .join('\n')}

      <!-- Subtitle -->
      ${subtitleLines
        .map(
          (line, idx) =>
            `<text x="64" y="${subtitleStartY + idx * 32}" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="400" fill="#cbd5e1">${escapeXml(line)}</text>`
        )
        .join('\n')}

      <!-- Divider + Footer Compliance Row -->
      <line x1="64" y1="532" x2="730" y2="532" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.5" />
      <text x="64" y="570" font-family="Helvetica Neue, Arial, sans-serif" font-size="17" font-weight="700" fill="#ffffff">Crossfire Mortgage Group LLC</text>
      <text x="64" y="596" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="400" fill="#94a3b8">Company NMLS #2898583  ·  Equal Housing Opportunity  ·  ${escapeXml(footerRight)}</text>

      <!-- White brand card container on right side (logo composited on top) -->
      <rect x="812" y="198" width="328" height="234" rx="26" fill="#ffffff" fill-opacity="0.97" />
      <rect x="812" y="198" width="328" height="234" rx="26" fill="none" stroke="#4ea82a" stroke-opacity="0.35" stroke-width="2" />
    </svg>
  `);
}

function buildBlogCardSvg({ category, title, description, pubDate }) {
  const titleLines = wrapText(title, 38, 3);
  const descLines = wrapText(description, 84, 2);

  const titleStartY = titleLines.length === 3 ? 236 : 256;
  const titleLineHeight = 56;
  const descStartY = titleStartY + titleLines.length * titleLineHeight + 20;

  const pillWidth = Math.min(360, Math.max(170, Math.ceil(category.length * 12.2 + 64)));

  return Buffer.from(`
    <svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f1e33" />
          <stop offset="55%" stop-color="#162b46" />
          <stop offset="100%" stop-color="#1e3656" />
        </linearGradient>
        <linearGradient id="accentRule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1a3150" />
          <stop offset="30%" stop-color="#4ea82a" />
          <stop offset="55%" stop-color="#34d32e" />
          <stop offset="80%" stop-color="#4ea82a" />
          <stop offset="100%" stop-color="#1a3150" />
        </linearGradient>
        <radialGradient id="blogGlow" cx="88%" cy="85%" r="45%">
          <stop offset="0%" stop-color="#4ea82a" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#4ea82a" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)" />
      <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#blogGlow)" />
      <rect x="0" y="0" width="${WIDTH}" height="9" fill="url(#accentRule)" />

      <!-- Category pill -->
      <rect x="64" y="68" width="${pillWidth}" height="38" rx="19" fill="#4ea82a" fill-opacity="0.2" stroke="#34d32e" stroke-opacity="0.6" stroke-width="1.5" />
      <circle cx="86" cy="87" r="5" fill="#34d32e" />
      <text x="102" y="93" font-family="Helvetica Neue, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="1.5" fill="#d9f9cf">${escapeXml(category.toUpperCase())}</text>
      <text x="${64 + pillWidth + 20}" y="93" font-family="Helvetica Neue, Arial, sans-serif" font-size="15" font-weight="700" fill="#94a3b8">CROSSFIRE MORTGAGE BLOG</text>

      <!-- White brand logo pill top-right -->
      <rect x="920" y="44" width="216" height="122" rx="20" fill="#ffffff" />

      <!-- Article Title -->
      ${titleLines
        .map(
          (line, idx) =>
            `<text x="64" y="${titleStartY + idx * titleLineHeight}" font-family="Georgia, Times New Roman, serif" font-size="44" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`
        )
        .join('\n')}

      <!-- Excerpt -->
      ${descLines
        .map(
          (line, idx) =>
            `<text x="64" y="${descStartY + idx * 30}" font-family="Helvetica Neue, Arial, sans-serif" font-size="21" font-weight="400" fill="#cbd5e1">${escapeXml(line)}</text>`
        )
        .join('\n')}

      <!-- Footer -->
      <line x1="64" y1="528" x2="1136" y2="528" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.5" />
      <circle cx="88" cy="568" r="22" fill="#4ea82a" fill-opacity="0.2" stroke="#34d32e" stroke-width="1.5" />
      <text x="88" y="574" text-anchor="middle" font-family="Georgia, Times New Roman, serif" font-size="16" font-weight="700" fill="#34d32e">MT</text>
      <text x="124" y="564" font-family="Helvetica Neue, Arial, sans-serif" font-size="17" font-weight="700" fill="#ffffff">Meaghan Teckenbrock  ·  Broker | Owner</text>
      <text x="124" y="588" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="400" fill="#94a3b8">NMLS #2269852  ·  Crossfire Mortgage Group LLC (Company NMLS #2898583)</text>

      <text x="1136" y="564" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="700" fill="#34d32e">crossfiremortgage.com/blog</text>
      <text x="1136" y="588" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="400" fill="#94a3b8">${escapeXml(pubDate)}</text>
    </svg>
  `);
}

async function renderPageCard(filename, config, keysPanel, pageLogo) {
  const baseSvg = buildPageCardSvg(config);
  const logoLeft = Math.round(812 + (328 - pageLogo.width) / 2);
  const logoTop = Math.round(198 + (234 - pageLogo.height) / 2);

  await sharp(baseSvg)
    .composite([
      { input: keysPanel, top: 9, left: 760 },
      {
        input: Buffer.from(`
          <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
            <rect x="812" y="198" width="328" height="234" rx="26" fill="#ffffff" fill-opacity="0.97" />
            <rect x="812" y="198" width="328" height="234" rx="26" fill="none" stroke="#4ea82a" stroke-opacity="0.4" stroke-width="2" />
          </svg>
        `),
        top: 0,
        left: 0,
      },
      { input: pageLogo.buffer, top: logoTop, left: logoLeft },
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, filename));
}

async function main() {
  await fs.mkdir(BLOG_OUT_DIR, { recursive: true });

  const [keysPanel, pageLogo, blogLogo] = await Promise.all([
    prepareKeysPanel(440, HEIGHT - 9),
    prepareLogoTile(280, 186),
    prepareLogoTile(182, 96),
  ]);

  const pageCards = [
    {
      filename: 'default.png',
      eyebrow: 'Florida Mortgage Brokerage',
      title: "Let's Make Your Florida Loan Happen",
      subtitle: 'Locally owned, client focused, and serving homebuyers & homeowners throughout Florida.',
      footerRight: '352-210-1774',
    },
    {
      filename: 'loan-options.png',
      eyebrow: '12 Florida Loan Programs',
      title: 'More Options. Personal Service.',
      subtitle: 'USDA, FHA, VA, Conventional, Down Payment Assistance, Manufactured Homes & Construction.',
      footerRight: 'crossfiremortgage.com/loan-options',
    },
    {
      filename: 'blog.png',
      eyebrow: 'North Central FL & Statewide Guides',
      title: 'The Crossfire Mortgage Blog',
      subtitle: 'Plain-English Florida guides on USDA rural loans, flood zones, DPA, manufactured homes & refinancing.',
      footerRight: 'crossfiremortgage.com/blog',
    },
    {
      filename: 'contact.png',
      eyebrow: 'Direct Local Guidance',
      title: "Let's Talk About Your Goals",
      subtitle: 'Connect with Meaghan Teckenbrock (Broker | Owner, NMLS #2269852) to review your Florida options.',
      footerRight: '352-210-1774',
    },
    {
      filename: 'disclaimers.png',
      eyebrow: 'Licensing & Compliance',
      title: 'Disclaimers & Licensing Information',
      subtitle: 'NMLS #2898583, Equal Housing Opportunity disclosures, privacy policy, and accessibility.',
      footerRight: 'crossfiremortgage.com/disclaimers',
    },
  ];

  for (const card of pageCards) {
    await renderPageCard(card.filename, card, keysPanel, pageLogo);
  }

  const blogFiles = (await fs.readdir(BLOG_DIR)).filter((f) => f.endsWith('.md')).sort();
  let blogCount = 0;

  for (const file of blogFiles) {
    const slug = file.replace(/\.md$/, '');
    const raw = await fs.readFile(path.join(BLOG_DIR, file), 'utf8');
    const fm = parseFrontmatter(raw);
    if (fm.draft === 'true') continue;

    const pubDateFormatted = fm.pubDate
      ? new Intl.DateTimeFormat('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        }).format(new Date(fm.pubDate))
      : 'Florida Mortgage Guide';

    const svg = buildBlogCardSvg({
      category: fm.category || 'Florida Mortgage',
      title: fm.title || slug,
      description: fm.description || '',
      pubDate: pubDateFormatted,
    });

    const logoLeft = Math.round(920 + (216 - blogLogo.width) / 2);
    const logoTop = Math.round(44 + (122 - blogLogo.height) / 2);

    await sharp(svg)
      .composite([{ input: blogLogo.buffer, top: logoTop, left: logoLeft }])
      .png({ compressionLevel: 9 })
      .toFile(path.join(BLOG_OUT_DIR, `${slug}.png`));

    blogCount += 1;
  }

  console.log(`Generated ${pageCards.length} site OG images and ${blogCount} blog OG images in public/images/og/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
