// Génère une page HTML statique par URL après le build (SEO : contenu et balises
// visibles par les moteurs sans exécuter de JavaScript), plus sitemap.xml et robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.join(root, 'dist/client');
const template = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf8');
const { render, routes, siteUrl, notFoundSeo } = await import('./dist/server/entry-server.js');

const page = (routePath, options) => {
  const { html, head } = render(routePath, options);
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
};

for (const route of routes) {
  const file = path.join(clientDir, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(route));
  console.log('page   /' + route);
}

fs.writeFileSync(path.join(clientDir, '404.html'), page('404/', { seo: notFoundSeo, noindex: true }));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${today}</lastmod><priority>${r ? '0.8' : '1.0'}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(clientDir, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(clientDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);
fs.writeFileSync(path.join(clientDir, '.nojekyll'), '');
console.log('sitemap.xml, robots.txt, 404.html');
