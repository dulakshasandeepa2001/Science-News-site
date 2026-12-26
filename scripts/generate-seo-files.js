import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const DOMAIN = 'https://sciencenewshub.click';

// Remove any stale _redirects from build output cache
for (const dir of ['dist', 'public']) {
  const redirectsPath = path.join(rootDir, dir, '_redirects');
  if (fs.existsSync(redirectsPath)) {
    try { fs.unlinkSync(redirectsPath); } catch (_) {}
  }
}

function main() {
  const today = new Date().toISOString().split('T')[0];

  const corePages = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/period-calculator', changefreq: 'weekly', priority: '0.95' },
    { path: '/bmi-calculator', changefreq: 'weekly', priority: '0.95' },
    { path: '/compound-interest-calculator', changefreq: 'weekly', priority: '0.95' },
    { path: '/loan-emi-calculator', changefreq: 'weekly', priority: '0.95' },
    { path: '/health-tools', changefreq: 'weekly', priority: '0.9' },
    { path: '/about', changefreq: 'monthly', priority: '0.85' },
    { path: '/contact', changefreq: 'monthly', priority: '0.85' },
    { path: '/privacy-policy', changefreq: 'monthly', priority: '0.8' },
    { path: '/terms', changefreq: 'monthly', priority: '0.8' },
    { path: '/disclaimer', changefreq: 'monthly', priority: '0.8' },
  ];

  // 1. Generate XML Sitemap (sitemap.xml)
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const page of corePages) {
    xml += `  <url>\n`;
    xml += `    <loc>${DOMAIN}${page.path}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `  </url>\n`;
  }
  xml += `</urlset>\n`;

  // 2. Generate Page Sitemap (page-sitemap.xml)
  let pageXml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  pageXml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  for (const page of corePages) {
    pageXml += `  <url>\n    <loc>${DOMAIN}${page.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n`;
  }
  pageXml += `</urlset>\n`;

  const targetDirs = [path.join(rootDir, 'public')];
  const distDir = path.join(rootDir, 'dist');
  if (fs.existsSync(distDir)) {
    targetDirs.push(distDir);
  }

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(path.join(dir, 'sitemap.xml'), xml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'page-sitemap.xml'), pageXml, 'utf-8');
  }

  console.log(`✓ Generated clean XML sitemaps for ${corePages.length} pages.`);
}

main();
