// Each language has its own address: English at /about-nadi, Tamil at /ta/about-nadi, and so on.
export const SITE_URL = 'https://iswariyasivasamy.com'
export const CODES = ['en', 'ta', 'te', 'kn', 'hi']
// Pages that stay out of search results in other languages (not translated yet, or never indexed).
export const ENGLISH_ONLY = ['/privacy-policy', '/terms-and-conditions', '/online-payment']

const PREFIX = /^\/(ta|te|kn|hi)(?=\/|$)/
export const urlLang = (path) => (path.match(PREFIX) || [])[1] || 'en'
export const basePath = (path) => path.replace(PREFIX, '').replace(/\/+$/, '') || '/'
export const localize = (path, code) => {
  const base = basePath(path)
  if (code === 'en') return base
  return '/' + code + (base === '/' ? '' : base)
}
export const absolute = (path) => SITE_URL + (path === '/' ? '/' : path)
// hreflang list for a page; empty when the page only exists in English for search engines
export const alternates = (path) => {
  const base = basePath(path)
  if (ENGLISH_ONLY.includes(base)) return []
  return [...CODES, 'x-default'].map((c) => ({ hreflang: c, href: absolute(localize(base, c === 'x-default' ? 'en' : c)) }))
}
