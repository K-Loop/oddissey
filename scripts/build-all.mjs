import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const outDir = resolve(root, 'dist');
const BASE_URL = process.env.SITE_URL || 'https://oddissey.in';
const TODAY = new Date().toISOString().slice(0, 10);

const apps = [
  { name: 'oddissey-intro', target: outDir },
  { name: 'salon', target: resolve(outDir, 'salon') },
  { name: 'gold', target: resolve(outDir, 'gold') },
  { name: 'tech', target: resolve(outDir, 'tech') },
  { name: 'admin', target: resolve(outDir, 'admin') },
];

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const app of apps) {
  const appDir = resolve(root, app.name);
  console.log(`\n=== Building ${app.name} ===`);
  if (!existsSync(resolve(appDir, 'node_modules', '.bin'))) {
    execSync('npm install', { cwd: appDir, stdio: 'inherit' });
  }
  execSync('npm run build', { cwd: appDir, stdio: 'inherit' });
  mkdirSync(app.target, { recursive: true });
  cpSync(resolve(appDir, 'dist'), app.target, { recursive: true });
}

// Generate robots.txt (disallowing /admin/, declaring sitemaps)
const robotsTxt = `User-agent: *
Allow: /
Allow: /salon/
Allow: /tech/
Allow: /gold/
Disallow: /admin/

Sitemap: ${BASE_URL}/sitemap.xml
Sitemap: ${BASE_URL}/sitemap-salon.xml
Sitemap: ${BASE_URL}/sitemap-tech.xml
Sitemap: ${BASE_URL}/sitemap-gold.xml
`;
writeFileSync(resolve(outDir, 'robots.txt'), robotsTxt);

function buildUrlSet(urls) {
  const entries = urls
    .map(
      ({ loc, priority = '0.8', changefreq = 'weekly' }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

// Division XML sitemaps
writeFileSync(
  resolve(outDir, 'sitemap-salon.xml'),
  buildUrlSet([
    { loc: `${BASE_URL}/salon/`, priority: '1.0' },
    { loc: `${BASE_URL}/salon/#services`, priority: '0.9' },
    { loc: `${BASE_URL}/salon/#branches`, priority: '0.9' },
    { loc: `${BASE_URL}/salon/#faq`, priority: '0.8' },
  ])
);

writeFileSync(
  resolve(outDir, 'sitemap-tech.xml'),
  buildUrlSet([
    { loc: `${BASE_URL}/tech/`, priority: '1.0' },
    { loc: `${BASE_URL}/tech/#electronics`, priority: '0.9' },
    { loc: `${BASE_URL}/tech/#repair`, priority: '0.9' },
    { loc: `${BASE_URL}/tech/#branches`, priority: '0.9' },
    { loc: `${BASE_URL}/tech/#faq`, priority: '0.8' },
  ])
);

writeFileSync(
  resolve(outDir, 'sitemap-gold.xml'),
  buildUrlSet([
    { loc: `${BASE_URL}/gold/`, priority: '1.0' },
    { loc: `${BASE_URL}/gold/#services`, priority: '0.9' },
    { loc: `${BASE_URL}/gold/#valuation`, priority: '0.9' },
    { loc: `${BASE_URL}/gold/#branches`, priority: '0.9' },
    { loc: `${BASE_URL}/gold/#faq`, priority: '0.8' },
  ])
);

// Master Sitemap Index
const masterSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_URL}/sitemap-salon.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-tech.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-gold.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
</sitemapindex>
`;
writeFileSync(resolve(outDir, 'sitemap.xml'), masterSitemap);

console.log('\nUnified ODDISSEY dist/, robots.txt & XML sitemaps assembled successfully.');
