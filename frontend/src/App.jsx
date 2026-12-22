import React, { Suspense, lazy, useEffect } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useLang } from './i18n/index.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import { PageHero } from './components/PageHero.jsx'
import slugs from './content/slugs.json'
import { updateSeoMetadata } from './lib/seo.js'

const Page = lazy(() => import('./pages/Page.jsx'))

function NotFound() {
  const { t } = useLang()
  useEffect(() => {
    updateSeoMetadata({ title: 'Page not found | Sivasamy Siva Nadi Astrology Center', description: 'This page could not be found.', path: '/', noindex: true })
  }, [])
  return (
    <>
      <PageHero title={t('Page not found')} />
      <section className="inner"><div className="wrap" style={{ textAlign: 'center' }}><Link className="btn" to="/"><span>{t('Back to Home')}</span></Link></div></section>
    </>
  )
}

// The old "Tamil Version" / "Telugu Version" … links now switch the whole site to that language.
function SwitchTo({ code }) {
  const { setLang } = useLang()
  useEffect(() => { setLang(code) }, [code, setLang])
  return <Navigate to="/" replace />
}
const LANG_ROUTES = { 'tamil-version': 'ta', 'telugu-version': 'te', 'kannada-version': 'kn', 'hindi-version': 'hi' }

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {Object.entries(LANG_ROUTES).map(([slug, code]) => <Route key={slug} path={slug} element={<SwitchTo code={code} />} />)}
        {slugs.filter((slug) => !LANG_ROUTES[slug]).map((slug) => <Route key={slug} path={slug} element={<Suspense fallback={<div className="route-wait" aria-hidden="true" />}><Page slug={slug} /></Suspense>} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
