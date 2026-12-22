import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const PUBLIC_ORIGIN = 'https://wortwelt.onrender.com';

export function verifyOrganicOutput(filePaths, sitemapXml, robotsTxt) {
  const files = new Set(filePaths.map((file) => file.replaceAll('\\', '/').replace(/^\.\//, '')));
  const errors = [];

  for (const required of ['index.html', 'robots.txt', 'sitemap.xml', 'share.js', 'share.css']) {
    if (!files.has(required)) errors.push(`Nedostaje obavezni javni fajl: ${required}`);
  }

  const indexNowKeyFiles = [...files].filter((file) => !file.includes('/') && /^[a-z0-9-]{8,128}\.txt$/i.test(file));
  if (indexNowKeyFiles.length !== 1) {
    errors.push('Potreban je tačno jedan javni IndexNow ključ-fajl u korenu sajta.');
  }

  if (!robotsTxt.includes(`Sitemap: ${PUBLIC_ORIGIN}/sitemap.xml`)) {
    errors.push('robots.txt ne upućuje na javni WortWelt sitemap.');
  }

  const urls = [...sitemapXml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) => match[1].trim());
  if (urls.length === 0) errors.push('sitemap.xml nema nijednu URL rutu.');

  for (const url of urls) {
    let parsed;
    try { parsed = new URL(url); } catch {
      errors.push(`Neispravna URL ruta u sitemap-u: ${url}`);
      continue;
    }
    if (parsed.origin !== PUBLIC_ORIGIN) {
      errors.push(`Sitemap ruta nije na WortWelt domenu: ${url}`);
      continue;
    }
    const route = parsed.pathname.replace(/^\/+|\/+$/g, '');
    const expectedFile = route ? `${route}/index.html` : 'index.html';
    if (!files.has(expectedFile)) errors.push(`Nedostaje ruta iz sitemap-a: ${expectedFile}`);
  }

  return errors;
}

function listFiles(root, current = root) {
  if (!existsSync(current)) return [];
  return readdirSync(current, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = resolve(current, entry.name);
    return entry.isDirectory()
      ? listFiles(root, fullPath)
      : [fullPath.slice(root.length + 1).replaceAll('\\', '/')];
  });
}

const distRoot = resolve(process.argv[2] ?? 'dist');
const sitemapPath = resolve(distRoot, 'sitemap.xml');
const robotsPath = resolve(distRoot, 'robots.txt');
const errors = verifyOrganicOutput(
  listFiles(distRoot),
  existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '',
  existsSync(robotsPath) ? readFileSync(robotsPath, 'utf8') : ''
);

if (errors.length > 0) {
  console.error(`Organic build check failed:\n- ${errors.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`Organic build check passed (${[...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>/g)].length} sitemap URLs).`);
}
