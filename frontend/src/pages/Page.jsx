import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import pages from '../content/pages.json'
import { PageHero } from '../components/PageHero.jsx'
import MessageForm from '../components/MessageForm.jsx'
import Gallery from './Gallery.jsx'
import { useLang } from '../i18n/index.jsx'
import { descriptionFromHtml, updateSeoMetadata } from '../lib/seo.js'
import seo from '../content/seo.json'

const SLOT = '<!--SLOT:contact-form-->'

export default function Page({ slug }) {
  const page = pages[slug]
  const { t, th, lang } = useLang()
  const navigate = useNavigate()
  const [slot, setSlot] = useState(null)

  useEffect(() => {
    const custom = lang === 'en' ? seo[slug] : null
    updateSeoMetadata({
      title: custom ? custom.title : `${t(page.title)} | Nadi Astrology Chennai – Sivasamy Siva Nadi`,
      description: custom ? custom.description : descriptionFromHtml(th(page.html.replace(SLOT, ' '))),
      path: `/${slug}`,
      noindex: !!(seo[slug] && seo[slug].noindex),
      crumbs: [{ name: 'Home', path: '/' }, { name: page.title, path: `/${slug}` }],
    })
    setSlot(document.getElementById('slot-contact-form'))
  }, [page, slug, lang])

  // Links that pointed at the old site now stay inside this one.
  const onClick = (e) => {
    const a = e.target.closest('a[data-internal]')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    navigate(a.getAttribute('href'))
  }

  const html = th(page.html.replace(SLOT, '<div id="slot-contact-form"></div>'))
  return (
    <>
      <PageHero title={t(page.title)} />
      <section className="inner">
        {slug === 'gallery' ? (
          <>
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
            <Gallery />
          </>
        ) : (
          <div className={'prose ' + (page.cls || '')} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
        )}
        {slot && createPortal(<MessageForm variant="contact" />, slot)}
      </section>
    </>
  )
}
