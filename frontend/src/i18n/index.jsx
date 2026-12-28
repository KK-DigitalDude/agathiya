import React, { createContext, useContext, useMemo } from 'react'
import { translateHtml } from './translate.js'
import { urlLang, localize } from './urls.js'

// English is the source text. Every other language is a dictionary { 'English text': 'translation' }
// loaded on demand, so visitors only download the language they pick.
export const LANGS = [
  { code: 'en', native: 'English' },
  { code: 'ta', native: 'தமிழ்' },
  { code: 'te', native: 'తెలుగు' },
  { code: 'kn', native: 'ಕನ್ನಡ' },
  { code: 'hi', native: 'हिन्दी' },
]

const loaders = {
  ta: () => import('./ta.json'),
  te: () => import('./te.json'),
  kn: () => import('./kn.json'),
  hi: () => import('./hi.json'),
}
const KEY = 'nadi-lang'

export function remember(lang) {
  try { localStorage.setItem(KEY, lang) } catch { /* private mode */ }
}

function storedLang() {
  try {
    const l = localStorage.getItem(KEY)
    return l && loaders[l] ? l : 'en'
  } catch { return 'en' }
}

export async function loadDict(lang) {
  return lang === 'en' ? null : (await loaders[lang]()).default
}

const setLang = (lang) => {
  remember(lang)
  window.location.assign(localize(window.location.pathname, lang))
}

const Ctx = createContext({ lang: 'en', t: (s) => s, th: (h) => h, setLang() {} })
export const useLang = () => useContext(Ctx)

export function LangProvider({ initial, children }) {
  const value = useMemo(() => {
    const { lang, dict } = initial
    return {
      lang,
      setLang,
      t: (s) => (dict && dict[s]) || s,
      th: (html) => (dict ? translateHtml(html, dict, lang) : html),
    }
  }, [initial])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// The address decides the language. A visitor who chose another language earlier is sent to that version.
export async function bootLang() {
  let lang = urlLang(window.location.pathname)
  const saved = storedLang()
  if (lang === 'en' && saved !== 'en') {
    window.location.replace(localize(window.location.pathname, saved))
    return new Promise(() => {})
  }
  document.documentElement.lang = lang
  return { lang, dict: await loadDict(lang) }
}
