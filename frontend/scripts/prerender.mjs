// Post-build SEO step: writes a static HTML file per page (own <title>, description, canonical, Open Graph,
// breadcrumb data and crawlable text) and regenerates sitemap.xml. Runs after `vite build`.
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

import { translateHtml } from '../src/i18n/translate.js'
import { LEGAL } from '../src/content/legal-translations.js'
import { SITE_URL as SITE, CODES, ENGLISH_ONLY, localize, absolute, alternates } from '../src/i18n/urls.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pages = JSON.parse(readFileSync(join(root, 'src/content/pages.json'), 'utf8'))
const seo = JSON.parse(readFileSync(join(root, 'src/content/seo.json'), 'utf8'))
const template = readFileSync(join(root, 'dist/index.html'), 'utf8')
const LANG_SLUGS = new Set(['tamil-version', 'telugu-version', 'kannada-version', 'hindi-version'])

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const text = (html) => html.replace(/<!--.*?-->/gs, ' ').replace(/<script.*?<\/script>/gs, ' ').replace(/<style.*?<\/style>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
const clip = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).trimEnd() + '…')

const { render } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)
const faq = JSON.parse(readFileSync(join(root, 'src/content/faq.json'), 'utf8'))
const today = new Date().toISOString().slice(0, 10)
const sitemap = []
const FB = /<meta name="facebook-domain-verification"[^>]*>\n?/
const fbVerify = (template.match(FB) || [''])[0]
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n</head>`
const hreflang = (path) => alternates(path).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />\n`).join('')
// inline the stylesheet (about 12 kB compressed) so nothing blocks the first paint
const cssFile = readdirSync(join(root, 'dist/assets')).find((f) => /^index-.*\.css$/.test(f))
const css = readFileSync(join(root, 'dist/assets', cssFile), 'utf8')
// the page is already HTML, so the script can wait behind the main photo and fonts
const shell = template.replace('<script type="module"', '<script type="module" fetchpriority="low"').replace(/<meta name="facebook-domain-verification"[^>]*>\n?/, '').replace(/<link rel="stylesheet"[^>]*href="\/assets\/index-[^"]*\.css">/, () => `<style>${css}</style>`)
const fonts = ['plus-jakarta-sans-latin', 'outfit-latin']
  .map((n) => readdirSync(join(root, 'dist/assets')).find((f) => f.startsWith(n)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n')
const SCRIPT = { ta: 'tamil', te: 'telugu', kn: 'kannada', hi: 'devanagari' }
const assets = readdirSync(join(root, 'dist/assets'))
const langPreloads = (lang) => {
  const dictFile = assets.find((f) => f.startsWith(`${lang}-`) && f.endsWith('.js'))
  const font = assets.find((f) => f.startsWith(`noto-serif-${SCRIPT[lang]}-`))
  return (dictFile ? `\n<link rel="modulepreload" href="/assets/${dictFile}" />` : '') +
    (font ? `\n<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />` : '')
}
const withApp = async (html, path, lang = 'en', dict = null) => {
  const app = await render(path, lang, dict)
  const early = lang === 'en' ? '' : langPreloads(lang)
  return html
    .replace(/<html lang="[^"]*"/, () => `<html lang="${lang}"`)
    .replace('</title>', () => `</title>\n${fonts}${early}`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${localize(path, lang)}">${app}</div>`)
}
const setHead = (html, { title, description, url }) => html
  .replace(/<title>.*?<\/title>/s, () => `<title>${esc(title)}</title>`)
  .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${esc(description)}" />`)
  .replace(/<link rel="canonical" href="[^"]*" \/>/, () => `<link rel="canonical" href="${url}" />`)
  .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(title))
  .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(description))
  .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url)
  .replace(/(<meta name="twitter:title" content=")[^"]*/, (_, a) => a + esc(title))
  .replace(/(<meta name="twitter:description" content=")[^"]*/, (_, a) => a + esc(description))
const toNoindex = (html) => html.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
const addToSitemap = (path, lang) => {
  const links = alternates(path).map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('')
  sitemap.push(`<url><loc>${absolute(localize(path, lang))}</loc><lastmod>${today}</lastmod>${links}</url>`)
}
const HOME_TITLE = 'Nadi Astrology in Chennai | Sivasamy Siva Nadi Astrology'
const HOME_DESC = 'Palm-leaf Nadi astrology in Chennai – in person at Medavakkam or online worldwide. 5 generations of Nadi heritage. Call +91 94438 28187.'

for (const lang of CODES) {
  const dict = lang === 'en' ? null : JSON.parse(readFileSync(join(root, `src/i18n/${lang}.json`), 'utf8'))
  const t = (x) => (dict && dict[x]) || x
  const out = lang === 'en' ? join(root, 'dist') : join(root, 'dist', lang)
  mkdirSync(out, { recursive: true })

  // home page
  let home = shell.replace('</head>', () => hreflang('/') + (lang === 'en' ? fbVerify : '') + '</head>')
  if (lang === 'en') {
    home = home.replace('</head>', () => ld({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }))
  } else {
    home = setHead(home, { title: t(HOME_TITLE), description: t(HOME_DESC), url: absolute(localize('/', lang)) })
  }
  writeFileSync(join(out, 'index.html'), await withApp(home, '/', lang, dict))
  addToSitemap('/', lang)

  for (const [slug, page] of Object.entries(pages)) {
    if (LANG_SLUGS.has(slug)) continue
    const meta = seo[slug] || {}
    const path = `/${slug}`
    const hidden = !!meta.noindex || (lang !== 'en' && ENGLISH_ONLY.includes(path))
    const title = lang === 'en' ? meta.title || `${page.title} | Sivasamy Siva Nadi` : `${t(page.title)} | Sivasamy Siva Nadi`
    const src = (lang !== 'en' && LEGAL[lang] && LEGAL[lang][slug]) || page.html
    const description = lang === 'en' ? meta.description || clip(text(page.html)) : clip(text(translateHtml(src, dict, lang)))
    const url = absolute(localize(path, lang))
    let html = setHead(shell, { title, description, url })
    if (hidden) html = toNoindex(html)
    else html = html.replace('</head>', () => hreflang(path) + '</head>')
    html = html.replace('</head>', () => ld({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: t('Home'), item: absolute(localize('/', lang)) }, { '@type': 'ListItem', position: 2, name: t(page.title), item: url }],
    }))
    writeFileSync(join(out, `${slug}.html`), await withApp(html, path, lang, dict))
    if (!hidden) addToSitemap(path, lang)
  }
}

// real "not found" page (the old /tamil-version … addresses redirect to /ta … in .htaccess)
const noindex = toNoindex(shell).replace(/<link rel="canonical"[^>]*>\n?/, '')
writeFileSync(join(root, 'dist/404.html'), await withApp(noindex.replace(/<title>.*?<\/title>/s, '<title>Page not found | Sivasamy Siva Nadi</title>'), '/404'))

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  ${sitemap.join('\n  ')}\n</urlset>\n`
writeFileSync(join(root, 'dist/sitemap.xml'), xml)
writeFileSync(join(root, 'public/sitemap.xml'), xml)
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerender: ${sitemap.length} URLs in sitemap, all pages rendered to HTML`)
process.exit(0)
