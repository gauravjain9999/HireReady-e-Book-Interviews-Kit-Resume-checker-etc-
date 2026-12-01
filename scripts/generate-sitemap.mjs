/* Runs after `vite build`: writes dist/sitemap.xml and dist/robots.txt from the site data,
   so every category and company page is listed automatically. */
import { writeFileSync } from 'node:fs'
import { SITE } from '../src/config/site.js'
import { CATEGORIES, COMPANIES } from '../src/data/companies.js'

const today = new Date().toISOString().slice(0, 10)
const routes = [
  ['/', '1.0', 'weekly'],
  ['/interview-questions', '0.9', 'weekly'],
  ['/ebooks', '0.9', 'weekly'],
  ['/resume-builder', '0.9', 'monthly'],
  ...Object.keys(CATEGORIES).map(k => [`/interview-questions/${k}`, '0.8', 'weekly']),
  ...COMPANIES.map(c => [`/interview-questions/${c.id}`, '0.7', 'weekly']),
  ['/about', '0.3', 'yearly'],
  ['/contact', '0.3', 'yearly'],
  ['/privacy-policy', '0.2', 'yearly'],
  ['/refund-policy', '0.2', 'yearly'],
  ['/terms', '0.2', 'yearly'],
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(([p, pr, cf]) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`
const robots = `User-agent: *
Allow: /
Disallow: /account
Disallow: /login
Disallow: /signup
Disallow: /forgot-password

Sitemap: ${SITE.url}/sitemap.xml
`

writeFileSync('dist/sitemap.xml', xml)
writeFileSync('dist/robots.txt', robots)
console.log(`sitemap.xml: ${routes.length} URLs · robots.txt written`)
