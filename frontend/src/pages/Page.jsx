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
import { LEGAL } from '../content/legal-translations.js'
import { basePath, ENGLISH_ONLY } from '../i18n/urls.js'

const SLOT = '<!--SLOT:contact-form-->'

export default function Page({ slug }) {
  const page = pages[slug]
  const { t, th, lang } = useLang()
  const navigate = useNavigate()
  const [slot, setSlot] = useState(null)
  // Privacy Policy and Terms have their own translated text; other pages use the English text with translated strings
  const body = (lang !== 'en' && LEGAL[lang] && LEGAL[lang][slug]) || page.html

  useEffect(() => {
    const custom = lang === 'en' ? seo[slug] : null
    updateSeoMetadata({
      title: custom ? custom.title : `${t(page.title)} | Sivasamy Siva Nadi`,
      description: custom ? custom.description : descriptionFromHtml(th(body.replace(SLOT, ' '))),
      path: `/${slug}`,
      noindex: !!(seo[slug] && seo[slug].noindex) || (lang !== 'en' && ENGLISH_ONLY.includes('/' + slug)),
      crumbs: [{ name: 'Home', path: '/' }, { name: page.title, path: `/${slug}` }],
    })
    setSlot(document.getElementById('slot-contact-form'))
  }, [page, slug, lang])

  // Links that pointed at the old site now stay inside this one.
  const onClick = (e) => {
    // Videos load the YouTube player only when asked for, so no YouTube scripts or cookies on page view.
    const v = e.target.closest('a[data-yt]')
    if (v && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
      e.preventDefault()
      const f = document.createElement('iframe')
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1`
      f.title = 'Nadi astrology video'
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
      v.replaceWith(f)
      return
    }
    const a = e.target.closest('a[data-internal]')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    navigate(basePath(a.getAttribute('href')))
  }

  const html = th(body.replace(SLOT, '<div id="slot-contact-form"></div>'))
  return (
    <>
      <PageHero title={(lang === 'en' && seo[slug]?.h1) || t(page.title)} />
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
