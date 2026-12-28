import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav.jsx'
import { Wheel, Kundli, Sky, Reveal } from './Cosmos.jsx'
import { quickLinks, countries, social, WA_NUMBER } from '../data.js'
import { useLang, LANGS, remember } from '../i18n/index.jsx'
import { localize } from '../i18n/urls.js'

const WA_TEXT = 'Hello, I came across your Sri Agathiya Siva Nadi website and would like to know more about Nadi astrology and how to book a reading. Could you please guide me?'
const Phone = ({ children }) => <span className="num">{children}</span>

export function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="langs" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} className={l.code === lang ? 'on' : ''} aria-pressed={l.code === lang} onClick={() => setLang(l.code)}>{l.native}</button>
      ))}
    </div>
  )
}

function Masthead() {
  const { t } = useLang()
  return (
    <header className="mast">
      <div className="topbar">
        <a href="tel:919443828187"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z" /></svg> <Phone>+91 94438 28187</Phone></a>
        <a href="mailto:iswariyasivasamy@gmail.com"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.2" /><path d="M3.5 7.2l8.5 6.2 8.5-6.2" /></svg> iswariyasivasamy@gmail.com</a>
        <LangSwitch />
      </div>
      <div className="wheel-bg"><Wheel className="wheel" /></div>
      <div className="mast-in">
        <div className="om">
          <span className="om-glyph" aria-hidden="true">உ</span>
          <span className="om-text">{t('OM NAMO NARAYANA')}</span>
          <span className="om-rule" aria-hidden="true"><i /></span>
        </div>
        <div className="plates">
          <div>
            <Link to="/" className="logo"><img src="/img/logo-banner.webp" width="1200" height="357" fetchPriority="high" alt={t('Sivasamy Siva Nadi Astrology Center')} /></Link>
          </div>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { t, lang } = useLang()
  const { pathname } = useLocation()
  return (
    <>
      <div className="tag">
        <Wheel className="tag-wheel" />
        <div className="wrap"><Reveal as="p">{t('DESTINY IS NOT UNCHANGABLE ONE. IT IS CHANGEABLE!! NADI ASTROLOGY ONLY CAN DO IT!!')}</Reveal></div>
      </div>
      <footer>
        <Kundli className="kundli k3" />
        <div className="wrap fgrid">
          <div>
            <h2>{t('Quick Links')}</h2>
            <ul className="quick">
              {quickLinks.map((l) => <li key={l.label}><Link to={l.href}>{t(l.label)}</Link></li>)}
              {LANGS.filter((l) => l.code !== lang).map((l) => <li key={l.code}><a href={localize(pathname, l.code)} lang={l.code} hrefLang={l.code} onClick={() => remember(l.code)}>{l.native}</a></li>)}
            </ul>
          </div>
          <div>
            <h2>{t('History Of Nadi Astrology')}</h2>
            <p>{t('Finding the very exact history of the nadi astrology is very difficult. Because,the period of writing can be know by us.the writing had been created thousand of years back,by the saint. By their enlightment and wisdom,they could know their future world. So, they wrote these writings it is the divine power.')}</p>
            <p>{t('How can we know the period? However, 300 years back, these bundles had arrived in this place by the blessings of god almighty.')}</p>
            <h2 className="h-sub">{t('Countries We Serve')}</h2>
            <ul className="countries">{countries.map((c) => <li key={c}>{t(c)}</li>)}</ul>
          </div>
          <div>
            <h2>{t('Contact Us')}</h2>
            <ul className="contact">
              <li><b>{t('Our Office')}</b><br />{t('Mrs.S.iswariya sivasamy M.Sc,')} {t('SRI AGASTHYA MAHASIVA SUKSHUMA NADI JYOTHIDA NILAYAM,')} {t("D.No.10/123, Vimala Nagar, 1st Cross Street, Near Domino's, Medavakkam. Chennai -")} <Phone>600 100</Phone> {t('Tamil Nadu')}<br />{t('Phone')} : <Phone>94438 28187</Phone><br /><a className="maplink" href="https://g.page/nadi-astrology-chennai?share" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.500a2.5 2.5 0 0 1 0 5z"/></svg>{t('Location')}<span aria-hidden="true">↗</span></a></li>
              <li>{t('Email')} :<br />iswariyasivasamy@gmail.com</li>
              <li>{t('Mobile')} :<br /><Phone>(+91) 9443828187</Phone><br /><Phone>(+91) 74023 27303</Phone></li>
            </ul>
          </div>
        </div>
      </footer>
      <div className="copy">
        <div className="socials">{social.map((x) => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>)}</div>
        <div className="legal-links"><Link to="/privacy-policy">{t('Privacy Policy')}</Link><span aria-hidden="true"> · </span><Link to="/terms-and-conditions">{t('Terms & Conditions')}</Link></div>{t('Copyright @')} <Phone>2026</Phone> {t('Sri Agathiya Siva Nadi. All Rights Reserved. Powered by')} <a href="https://digital-dude.com/" target="_blank" rel="noopener noreferrer">Digital Dude</a></div>
    </>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useLang()
  const first = useRef(pathname)
  const last = useRef(pathname)
  const waLink = 'https://api.whatsapp.com/send?phone=' + WA_NUMBER + '&text=' + encodeURIComponent(t(WA_TEXT))
  // New page = start at the top immediately (no visible scrolling), even though the site smooth-scrolls elsewhere.
  useLayoutEffect(() => {
    if (last.current === pathname) return // first load: keep the browser's own scroll position
    last.current = pathname
    first.current = null
    const root = document.documentElement
    root.style.scrollBehavior = 'auto'
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    root.style.scrollBehavior = ''
  }, [pathname])
  return (
    <>
      <Sky />
      <Masthead />
      <Nav />
      <a className="float wa" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="/img/whatsapp.webp" alt="WhatsApp chat" width="30" height="30" fetchPriority="low" /></a>
      <a className="float ph" href="tel:919443828187" aria-label={t('Call')}><img src="/img/telephone.webp" alt="Phone call" width="30" height="30" fetchPriority="low" /></a>
      <main key={pathname} id="main" className={pathname === first.current ? undefined : 'page-in'}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
