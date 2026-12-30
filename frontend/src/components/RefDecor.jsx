import React from 'react'
import { Link } from 'react-router-dom'

/* Decorative pieces in the style of optin-blr-hyd.iswariyasivasamy.com, used only in empty background areas. */

// lotus divider
export function LotusDivider() {
  return (
    <div className="lotus" aria-hidden="true">
      <svg viewBox="0 0 100 20">
        <path d="M50,2 C53,8 62,10 70,10 C62,10 53,12 50,18 C47,12 38,10 30,10 C38,10 47,8 50,2 Z" />
        <circle cx="50" cy="10" r="3" /><circle cx="20" cy="10" r="2" /><circle cx="80" cy="10" r="2" />
        <line x1="5" y1="10" x2="15" y2="10" /><line x1="85" y1="10" x2="95" y2="10" />
      </svg>
    </div>
  )
}

// faint palm-leaf (olai chuvadi) outline that sits in a section's empty top corner
export function PalmLeaf({ side = 'left' }) {
  return (
    <div className={'palm-deco ' + side} aria-hidden="true">
      <svg viewBox="0 0 320 80" fill="none" stroke="currentColor">
        <ellipse cx="160" cy="40" rx="155" ry="28" strokeWidth="1.5" />
        <line x1="5" y1="40" x2="315" y2="40" strokeWidth="1.2" />
        {[[60, 48, 18], [90, 78, 14], [120, 112, 13], [160, 160, 12], [200, 208, 13], [230, 242, 14], [260, 272, 18]].map(([a, b, y]) => <line key={a} x1={a} y1="40" x2={b} y2={y} strokeWidth=".6" />)}
        <line x1="50" y1="28" x2="270" y2="28" strokeWidth=".5" strokeDasharray="5,6" />
        <line x1="50" y1="52" x2="270" y2="52" strokeWidth=".5" strokeDasharray="5,6" />
      </svg>
    </div>
  )
}

// row of graha symbols
export function PlanetRow() {
  return (
    <div className="planets" aria-hidden="true">
      <span /><b>☀</b><b>☽</b><b>♂</b><b>☿</b><b>♃</b><b>♀</b><b>♄</b><span />
    </div>
  )
}

// pulsing-dot pill tag
export function TopPill({ children }) {
  return <div className="top-pill"><span className="pill-dot" /><span>{children}</span></div>
}

// saffron call-to-action block
export function CtaBlock({ to, main, sub }) {
  return (
    <div className="cta-block-wrap">
      <Link to={to} className="cta-block"><span className="cta-block-main">{main}</span>{sub && <span className="cta-block-sub">{sub}</span>}</Link>
    </div>
  )
}

// rotating Vedic zodiac wheel (from the reference hero background)
export function AstroWheel({ side = 'left' }) {
  const ticks = [[200, 4, 200, 18], [298, 24, 290, 38], [376, 102, 362, 110], [396, 200, 382, 200], [376, 298, 362, 290], [298, 376, 290, 362], [200, 396, 200, 382], [102, 376, 110, 362], [24, 298, 38, 290], [4, 200, 18, 200], [24, 102, 38, 110], [102, 24, 110, 38]]
  const grahas = [[200, 82, 4], [277, 108, 3], [318, 179, 3.5], [304, 260, 3], [241, 313, 4], [159, 313, 3], [96, 260, 3.5], [82, 179, 3], [123, 108, 3]]
  return (
    <div className={'wheel-deco ' + side} aria-hidden="true">
      <svg viewBox="0 0 400 400" stroke="currentColor" fill="none">
        {[[196, 1], [158, .6], [118, .6], [78, .8], [38, 1]].map(([r, w]) => <circle key={r} cx="200" cy="200" r={r} strokeWidth={w} />)}
        {[[200, 4, 200, 396], [4, 200, 396, 200], [102, 24, 298, 376], [24, 102, 376, 298], [24, 298, 376, 102], [102, 376, 298, 24]].map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} strokeWidth=".5" />)}
        {grahas.map(([x, y, r]) => <circle key={x + '-' + y} cx={x} cy={y} r={r} fill="currentColor" stroke="none" />)}
        {ticks.map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} strokeWidth="1.5" />)}
      </svg>
    </div>
  )
}

// floating palm-leaf manuscript picture / thumbprint (reference "olai chuvadi" + "thumbprint" decorations)
export function Olai({ side = 'left', pos = 'top' }) {
  return <div className={'olai-deco ' + side + ' ' + pos} aria-hidden="true"><img src="/img/olaichuvadi.webp" alt="Palm-leaf Nadi manuscript" loading="lazy" decoding="async" width="700" height="467" /></div>
}
export function Thumb({ side = 'right', pos = 'top' }) {
  return <div className={'thumb-deco ' + side + ' ' + pos} aria-hidden="true"><img src="/img/thumbprint-300.webp" srcSet="/img/thumbprint-150.webp 150w, /img/thumbprint-300.webp 300w" sizes="150px" alt="Thumb impression used to find a Nadi leaf" loading="lazy" decoding="async" width="300" height="300" /></div>
}

// twinkling gold dots (reference "nadi-star-dot"), kept to the empty side margins
const DOTS = [[3, 10, 8, 0], [2, 24, 4, .6], [4, 12, 14, 1.2], [2, 33, 7, .4], [3, 40, 16, 1.8], [3, 14, 90, 2.1], [2, 28, 94, .3], [4, 36, 86, 1.5], [2, 9, 80, .7], [3, 42, 92, .9]]
export function StarDots() {
  return (
    <div className="star-dots" aria-hidden="true">
      {DOTS.map(([sz, top, left, d], i) => <span key={i} style={{ width: sz, height: sz, top: top + '%', left: left + '%', animationDelay: d + 's' }} />)}
    </div>
  )
}
