import { localize, basePath } from './urls.js'

const norm = (s) => s.replace(/\s+/g, ' ').trim()
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const encode = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Translate the text of an HTML string (inner-page content). Plain string work, so the build and the browser give the same result.
export function translateHtml(html, dict, lang) {
  return html.split(/(<!--[\s\S]*?-->|<[^>]*>)/).map((part, i) => {
    if (i % 2) return part.startsWith('<a ') && part.includes('data-internal') ? part.replace(/href="(\/[^"]*)"/, (_, p) => `href="${localize(basePath(p), lang)}"`) : part
    const hit = dict[norm(decode(part))]
    return hit ? (/^\s/.test(part) ? ' ' : '') + encode(hit) + (/\s$/.test(part) ? ' ' : '') : part
  }).join('')
}
