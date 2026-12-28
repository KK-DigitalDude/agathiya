import { SITE_URL, urlLang, localize, absolute, alternates } from '../i18n/urls.js'

const SHARE_IMAGE = `${SITE_URL}/img/og-image-v3.jpg`

function setMeta(selector, attribute, value, content) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, value)
    document.head.appendChild(element)
  }
  element.content = content
}

export function setJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!data) { if (el) el.remove(); return }
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function updateSeoMetadata({ title, description, path, noindex = false, crumbs }) {
  const lang = urlLang(window.location.pathname)
  const here = (p) => absolute(localize(p, lang))
  const url = here(path)
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
  if (!noindex) for (const a of alternates(path)) {
    const el = document.createElement('link')
    el.rel = 'alternate'; el.hreflang = a.hreflang; el.href = a.href
    document.head.appendChild(el)
  }
  document.title = title

  const canonical = document.head.querySelector('link[rel="canonical"]') || document.createElement('link')
  canonical.rel = 'canonical'
  canonical.href = url
  if (!canonical.parentNode) document.head.appendChild(canonical)

  setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  setJsonLd('ld-breadcrumb', crumbs ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: here(c.path) })),
  } : null)
  setMeta('meta[name="description"]', 'name', 'description', description)
  setMeta('meta[property="og:title"]', 'property', 'og:title', title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', description)
  setMeta('meta[property="og:url"]', 'property', 'og:url', url)
  setMeta('meta[property="og:image"]', 'property', 'og:image', SHARE_IMAGE)
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', SHARE_IMAGE)
}

export function descriptionFromHtml(html) {
  const container = document.createElement('div')
  container.innerHTML = html
  const text = (container.textContent || '').replace(/\s+/g, ' ').trim()
  if (text.length <= 160) return text

  const boundary = text.lastIndexOf(' ', 159)
  return `${text.slice(0, boundary > 100 ? boundary : 159).trimEnd()}…`
}
