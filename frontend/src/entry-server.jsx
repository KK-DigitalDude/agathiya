import React from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { LangProvider } from './i18n/index.jsx'
import { localize } from './i18n/urls.js'

export async function render(url, lang = 'en', dict = null) {
  const { prelude } = await prerender(
    <LangProvider initial={{ lang, dict }}>
      <StaticRouter location={localize(url, lang)} basename={lang === 'en' ? undefined : '/' + lang}>
        <App />
      </StaticRouter>
    </LangProvider>,
    { progressiveChunkSize: Infinity },
  )
  return new Response(prelude).text()
}
