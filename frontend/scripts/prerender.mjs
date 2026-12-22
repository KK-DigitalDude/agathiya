// Post-build SEO step: writes a static HTML file per page (own <title>, description, canonical, Open Graph,
// breadcrumb data and crawlable text) and regenerates sitemap.xml. Runs after `vite build`.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://iswariyasivasamy.com'
const pages = JSON.parse(readFileSync(join(root, 'src/content/pages.json'), 'utf8'))
const seo = JSON.parse(readFileSync(join(root, 'src/content/seo.json'), 'utf8'))
const template = readFileSync(join(root, 'dist/index.html'), 'utf8')
const LANG_SLUGS = new Set(['tamil-version', 'telugu-version', 'kannada-version', 'hindi-version'])

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const text = (html) => html.replace(/<!--.*?-->/gs, ' ').replace(/<script.*?<\/script>/gs, ' ').replace(/<style.*?<\/style>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
const clip = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).trimEnd() + '…')

const sitemap = [`<url><loc>${SITE}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`]

for (const [slug, page] of Object.entries(pages)) {
  if (LANG_SLUGS.has(slug)) continue
  const body = text(page.html)
  const meta = seo[slug] || {}
  const title = meta.title || `${page.title} | Nadi Astrology Chennai – Sivasamy Siva Nadi`
  const description = meta.description || clip(body)
  const url = `${SITE}/${slug}`
  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: page.title, item: url }],
  }
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(description)}`)
  if (meta.noindex) html = html.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
  html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n</head>`)
  // crawlable content for bots that do not run JavaScript
  html = html.replace(/<noscript>\s*<h1>.*?<\/h1>\s*<p>.*?<\/p>/s, `<noscript>\n<h1>${esc(page.title)} – Sivasamy Siva Nadi Astrology Center</h1>\n<p>${esc(clip(body, 4000))}</p>`)
  writeFileSync(join(root, 'dist', `${slug}.html`), html)
  if (!meta.noindex) sitemap.push(`<url><loc>${url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`)
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${sitemap.join('\n  ')}\n</urlset>\n`
writeFileSync(join(root, 'dist/sitemap.xml'), xml)
writeFileSync(join(root, 'public/sitemap.xml'), xml)
console.log(`prerender: ${sitemap.length} URLs in sitemap, ${Object.keys(pages).length - LANG_SLUGS.size} page files`)
