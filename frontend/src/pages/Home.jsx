import React, { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Visitors from '../components/Visitors.jsx'
import Services from '../components/Services.jsx'
import MessageForm from '../components/MessageForm.jsx'
import { Kundli, MoonDivider, Reveal, SectionTitle, Leaf, HexPortrait } from '../components/Cosmos.jsx'
import { LotusDivider, PalmLeaf, PlanetRow, TopPill, CtaBlock, AstroWheel, Olai, Thumb, StarDots } from '../components/RefDecor.jsx'
import { slides, team, countries, about, testimonials } from '../data.js'
import { useLang } from '../i18n/index.jsx'

const WorldMap = lazy(() => import('../components/WorldMap.jsx'))
const Phone = ({ children }) => <span className="num">{children}</span>
const SIGNS = '♈♉♊♋'

function Hero() {
  const { t } = useLang()
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % slides.length), 5500)
    return () => clearTimeout(t)
  }, [i])
  return (
    <div className="hero wrap">
      <div className="slider">
        <AnimatePresence mode="sync">
          <motion.img key={i} src={slides[i]} alt={t('Sri Agathiya Siva Nadi')} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: 'easeOut' }} />
        </AnimatePresence>
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <div className="dots">
          {slides.map((_, k) => <button key={k} aria-label={t('Slide') + ' ' + (k + 1)} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}
        </div>
      </div>
    </div>
  )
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
        <SectionTitle h="h1">{t('Welcome to sivasamy siva nadi astrology center')}</SectionTitle>
        <Reveal className="badges">
          <img className="b-lang" src="/img/lang.png" alt="" />
          <img className="b-orig" src="/img/original.png" alt={t('The original nadi family of Vaitheeswarankoil — Guruji A.Sivasamy — 5 generations of nadi heritage')} />
        </Reveal>
        <div className="lineage">
          {team.map((p, k) => (
            <Reveal key={p.name} delay={k * 0.12} className="person">
              <div className="pwrap">
                <span className="thread" aria-hidden="true" />
                <motion.div className="hexwrap" whileHover={{ y: -8, scale: 1.04 }} transition={{ type: 'spring', stiffness: 240, damping: 16 }}>
                  <HexPortrait src={p.img} alt={t(p.name)} glyph={SIGNS[k]} />
                </motion.div>
              </div>
              <Leaf className="sm plate">
                <h2>{t(p.name)}</h2>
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
  useEffect(() => { document.title = t('Online Nadi Astrology in Chennai | Online Nadi Astrology') }, [lang])
  useEffect(() => {
    // canonical + og:url from the site's own origin (works on any domain)
    const url = window.location.origin + '/'
    let c = document.querySelector('link[rel="canonical"]')
    if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c) }
    c.href = url
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', url + 'img/original.png')
  }, [])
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
              <p>{t('Sivasamy Siva Nadi Astrology Center have the expert knowledge and genuine passion for Nadi Astrology. Feel Free to call us on')} <a href="tel:9443828187"><Phone>+91 9443828187</Phone></a> {t('anytime, Drop us an email at')} sriagathiyastrology@gmail.com</p>
            </Leaf>
          </Reveal>
        </div>
      </section>

      <section className="s-visitors">
        <div className="wrap"><SectionTitle>{t('Our Visitors')}</SectionTitle></div>
        <Reveal className="vfull"><Visitors /></Reveal>
      </section>

      <section className="s-services">
        <PalmLeaf side="left" />
        <div className="wrap">
          <SectionTitle>{t('Our Services')}</SectionTitle>
          <Services />
          <CtaBlock to="/contact" main={t('Consult the Nadi — Contact Us') + ' →'} sub={t('Call') + ' +91 9443828187'} />
        </div>
      </section>

      <LotusDivider />

      <section className="s-map" aria-labelledby="map-h">
        <Olai side="left" pos="top" />
        <Thumb side="right" />
        <div className="wrap">
          <SectionTitle><span id="map-h">{t('Countries We Serve')}</span></SectionTitle>
          <TopPill>{t('Trusted in')} {countries.length} {t('countries')} • {t('click a country to zoom in')}</TopPill>
          <Suspense fallback={<div className="wmap-ph" />}><WorldMap /></Suspense>
        </div>
      </section>

      <LotusDivider />

      <section className="s-testi">
        <PalmLeaf side="right" />
        <div className="wrap">
          <SectionTitle>{t('Testimonials')}</SectionTitle>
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

      <PlanetRow />

      <section className="s-form">
        <AstroWheel side="left" />
        <Olai side="right" pos="top" />
        <div className="wrap">
          <SectionTitle>{t('Send Us A Message')}</SectionTitle>
          <Reveal><MessageForm variant="home" source="home" /></Reveal>
        </div>
      </section>
    </>
  )
}
