import React, { startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { LangProvider, bootLang } from './i18n/index.jsx'
import { initAnalytics } from './analytics.js'
import './styles.css'

// Load the saved language first so the page never flashes English before switching.
bootLang().then((initial) => {
  const el = document.getElementById('root')
  const app = (
    <LangProvider initial={initial}>
      <BrowserRouter basename={initial.lang === 'en' ? undefined : '/' + initial.lang}>
        <App />
      </BrowserRouter>
    </LangProvider>
  )
  // The build pre-renders every page in every language: reuse that HTML when it matches this address.
  const here = window.location.pathname.replace(/(.)\/+$/, '$1')
  // As a transition, hydration runs in small slices and never blocks the page for long.
  if (el.dataset.path === here) startTransition(() => { hydrateRoot(el, app) })
  else createRoot(el).render(app)
  initAnalytics()
})
