import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import Visitors from '../components/Visitors.jsx'
import Services from '../components/Services.jsx'
import MessageForm from '../components/MessageForm.jsx'
import { Kundli, MoonDivider, Reveal, SectionTitle, Leaf, HexPortrait } from '../components/Cosmos.jsx'
import { LotusDivider, PalmLeaf, PlanetRow, TopPill, CtaBlock, AstroWheel, Olai, Thumb, StarDots } from '../components/RefDecor.jsx'
import { slides, team, countries, about, testimonials } from '../data.js'
import { useLang } from '../i18n/index.jsx'
import Faq from '../components/Faq.jsx'
import { updateSeoMetadata } from '../lib/seo.js'

const WorldMap = lazy(() => import('../components/WorldMap.jsx'))
const Phone = ({ children }) => <span className="num">{children}</span>
const SIGNS = '♈♉♊♋'

function Hero() {
  const { t } = useLang()
  const [i, setI] = useState(0)
  // only download a slide once it is about to be shown
  const [seen, setSeen] = useState(() => new Set([0]))
  useEffect(() => { setSeen((v) => (v.has(i) ? v : new Set(v).add(i))) }, [i])
  const start = useRef(null)
  const n = slides.length
  const go = (d) => setI((v) => (v + d + n) % n)
  useEffect(() => {
    const id = setTimeout(() => setI((v) => (v + 1) % n), 5500)
    return () => clearTimeout(id)
  }, [i, n])
  const down = (e) => { start.current = { x: e.clientX, y: e.clientY } }
  const up = (e) => {
    const s = start.current; start.current = null
    if (!s) return
    const dx = e.clientX - s.x, dy = e.clientY - s.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    else if (e.pointerType === 'mouse' && Math.abs(dx) < 8 && Math.abs(dy) < 8 && !e.target.closest('button')) go(1) // click anywhere on the photo = next
  }
  const key = (e) => { if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1) }
  return (
    <div className="hero wrap">
      <div className="slider" tabIndex={0} role="region" aria-roledescription="carousel" aria-label={t('Sri Agathiya Siva Nadi')}
        onPointerDown={down} onPointerUp={up} onPointerCancel={() => { start.current = null }} onKeyDown={key}>
        {slides.map((src, k) => (seen.has(k) ? (
          <div key={src} className={'slide' + (k === i ? ' on' : '')} aria-hidden={k !== i}>
            <img className="slide-fg" src={src} srcSet={`${src.replace('.webp', '-640.webp')} 640w, ${src.replace('.webp', '-720.webp')} 720w, ${src.replace('.webp', '-800.webp')} 800w, ${src.replace('.webp', '-1000.webp')} 1000w, ${src} 1600w`} sizes="(max-width: 1220px) 94vw, 1180px" width="1600" height="1067" fetchPriority={k === 0 ? 'high' : 'auto'} alt={`${t('Nadi astrology at Sivasamy Siva Nadi Astrology Center, Chennai')} ${k + 1}`} draggable={false} />
          </div>
        ) : null))}
        <button type="button" className="sl-arrow prev" aria-label={t('Previous slide')} onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>
        </button>
        <button type="button" className="sl-arrow next" aria-label={t('Next slide')} onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
        </button>
        <div className="dots">
          {slides.map((_, k) => <button key={k} aria-label={t('Slide') + ' ' + (k + 1)} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}
        </div>
      </div>
    </div>
  )
}

function LazyMap() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect() } }, { rootMargin: '400px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref}>{show ? <Suspense fallback={<div className="wmap-ph" />}><WorldMap /></Suspense> : <div className="wmap-ph" />}</div>
}

function Lineage() {
  const { t } = useLang()
  return (
    <section className="s-team">
      <StarDots />
      <PalmLeaf side="left" />
      <Olai side="right" pos="mid" />
      <Thumb side="left" pos="mid" />
      <div className="wrap">
        <SectionTitle h="h1">{t('Nadi Astrology in Chennai')}{' '}<span className="h1-sub">{t('Sivasamy Siva Nadi Astrology Center')}</span></SectionTitle>
        <Reveal className="badges">
          <img className="b-lang" src="/img/lang.webp" alt="Siva Nadi written in English, Telugu, Kannada and Hindi" width="452" height="29" loading="lazy" decoding="async" />
          <img className="b-orig" src="/img/heritage-badge-360.webp" srcSet="/img/heritage-badge-240.webp 240w, /img/heritage-badge-360.webp 360w" sizes="(max-width: 666px) 160px, (max-width: 958px) 24vw, 230px" width="640" height="641" loading="lazy" decoding="async" alt={t('The original nadi family of Vaitheeswarankoil — Guruji A.Sivasamy — 5 generations of nadi heritage')} />
        </Reveal>
        <div className="lineage">
          {team.map((p, k) => (
            <Reveal key={p.name} delay={k * 0.12} className="person">
              <div className="pwrap">
                <span className="thread" aria-hidden="true" />
                <div className="hexwrap">
                  <HexPortrait src={p.img} alt={t(p.name)} glyph={SIGNS[k]} />
                </div>
              </div>
              <Leaf className="sm plate">
                <p className="pname">{t(p.name)}</p>
                <p>{p.role.map((r, n) => <React.Fragment key={n}>{n > 0 && <br />}{t(r)}</React.Fragment>)}</p>
              </Leaf>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { t, lang } = useLang()
  useEffect(() => {
    updateSeoMetadata({
      title: t('Nadi Astrology in Chennai | Sivasamy Siva Nadi Astrology'),
      description: t('Palm-leaf Nadi astrology in Chennai – in person at Medavakkam or online worldwide. 5 generations of Nadi heritage. Call +91 94438 28187.'),
      path: '/',
      crumbs: null,
    })
  }, [lang])
  return (
    <>
      <Hero />
      <Lineage />
      <MoonDivider />
      <section className="s-about">
        <Kundli className="kundli k1" />
        <Kundli className="kundli k2" />
        <div className="wrap">
          <SectionTitle>{t('Dear Visitors')}</SectionTitle>
          <Reveal>
            <Leaf className="big">
              {about.map((a, i) => <p key={i}>{t(a)}</p>)}
              <p>{t('Sivasamy Siva Nadi Astrology Center have the expert knowledge and genuine passion for Nadi Astrology. Feel Free to call us on')} <a href="tel:9443828187"><Phone>+91 9443828187</Phone></a> {t('anytime, Drop us an email at')} iswariyasivasamy@gmail.com</p>
            </Leaf>
          </Reveal>
        </div>
      </section>

      <section className="s-visitors">
        <div className="wrap"><SectionTitle>{lang === 'en' ? 'Our Nadi Astrology Visitors' : t('Our Visitors')}</SectionTitle></div>
        <Reveal className="vfull"><Visitors /></Reveal>
      </section>

      <section className="s-services">
        <PalmLeaf side="left" />
        <div className="wrap">
          <SectionTitle>{lang === 'en' ? 'Our Nadi Astrology Services' : t('Our Services')}</SectionTitle>
          <Services />
          <CtaBlock to="/contact" main={t('Consult the Nadi — Contact Us') + ' →'} sub={t('Call') + ' +91 9443828187'} />
        </div>
      </section>

      <LotusDivider />

      <section className="s-map" aria-labelledby="map-h">
        <Olai side="left" pos="top" />
        <Thumb side="right" />
        <div className="wrap">
          <SectionTitle><span id="map-h">{lang === 'en' ? 'Countries We Serve with Nadi Astrology' : t('Countries We Serve')}</span></SectionTitle>
          <TopPill>{t('Trusted in')} {countries.length} {t('countries')} • {t('click a country to zoom in')}</TopPill>
          <LazyMap />
        </div>
      </section>

      <LotusDivider />

      <section className="s-testi">
        <PalmLeaf side="right" />
        <div className="wrap">
          <SectionTitle>{lang === 'en' ? 'Nadi Astrology Testimonials' : t('Testimonials')}</SectionTitle>
          <div className="tgrid">
            {testimonials.map((x, i) => (
              <Reveal key={x.n} delay={(i % 2) * 0.12} className={'tcell c' + i}>
                <Leaf tilt={i % 2 ? 0.7 : -0.7}>
                  <blockquote>{t(x.q)}</blockquote>
                  <strong className="tname">{t(x.n)}</strong>
                </Leaf>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lang === 'en' && <Faq />}

      <PlanetRow />

      <section className="s-form">
        <AstroWheel side="left" />
        <Olai side="right" pos="top" />
        <div className="wrap">
          <SectionTitle>{lang === 'en' ? 'Book Your Nadi Astrology Reading' : t('Send Us A Message')}</SectionTitle>
          <Reveal><MessageForm variant="home" /></Reveal>
        </div>
      </section>
    </>
  )
}
