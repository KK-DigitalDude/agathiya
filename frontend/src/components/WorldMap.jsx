import React, { useCallback, useEffect, useRef, useState } from 'react'
import map from './worldMapData.js'
import { countries } from '../data.js'
import { useLang } from '../i18n/index.jsx'

// Antarctica is left out, so the bottom of the 1000x500 frame is empty - crop it.
const VIEW_H = 432
const FULL = [0, 0, map.w, VIEW_H]
// Pin: tip of the teardrop sits on (0,0) so it lands exactly on the country.
const PIN = 'M0 0C-3.5-5-6-8-6-11.5a6 6 0 1 1 12 0C6-8 3.5-5 0 0z'
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)
const MAX_ZOOM = 14

// viewBox (same aspect as the frame) that frames a country's bounding box with some air around it
function boxFor(name) {
  const [x0, y0, x1, y1] = map.zoom[name]
  const bw = Math.max(x1 - x0, 1), bh = Math.max(y1 - y0, 1)
  const s = Math.min(Math.max(Math.min(map.w / (bw * 1.6), VIEW_H / (bh * 1.6)), 1.12), MAX_ZOOM)
  const w = map.w / s, h = VIEW_H / s
  const x = Math.min(Math.max((x0 + x1) / 2 - w / 2, 0), map.w - w)
  const y = Math.min(Math.max((y0 + y1) / 2 - h / 2, 0), VIEW_H - h)
  return [x, y, w, h]
}

export default function WorldMap() {
  const { t } = useLang()
  const ref = useRef(null)
  const svgRef = useRef(null)
  const vb = useRef(FULL)
  const raf = useRef(0)
  const [seen, setSeen] = useState(false)
  const [active, setActive] = useState(null)
  const [zoomed, setZoomed] = useState(null)

  // Start the pin animation only once the map scrolls into view (nothing runs off-screen).
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const apply = (b) => {
    vb.current = b
    const s = svgRef.current
    if (!s) return
    s.setAttribute('viewBox', b.map((n) => +n.toFixed(3)).join(' '))
    s.style.setProperty('--k', b[2] / map.w) // pins/labels counter-scale with this so they keep their size
  }

  // Smoothly tween the viewBox (pan + zoom in one motion).
  const flyTo = useCallback((to) => {
    cancelAnimationFrame(raf.current)
    const from = vb.current
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { apply(to); return }
    const dist = Math.hypot(to[0] - from[0], to[1] - from[1]) + Math.abs(to[2] - from[2])
    const dur = Math.min(1300, 700 + dist * 1.1)
    const t0 = performance.now()
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1), e = ease(p)
      apply(from.map((v, i) => v + (to[i] - v) * e))
      if (p < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [])
  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const pick = (c) => {
    if (zoomed === c) { setZoomed(null); flyTo(FULL) } else { setZoomed(c); flyTo(boxFor(c)) }
  }
  const reset = () => { setZoomed(null); flyTo(FULL) }
  const onKey = (e) => { if (e.key === 'Escape' && zoomed) reset() }

  const label = t('Sri Agathiya Siva Nadi astrology is served in') + ' ' + countries.map((c) => t(c)).join(', ')

  return (
    <div className={'wmap' + (seen ? ' in' : '') + (zoomed ? ' zoomed' : '')} ref={ref} onKeyDown={onKey}>
      <div className="wmap-card">
        {zoomed && (
          <div className="wmap-bar">
            <button type="button" className="wmap-back" onClick={reset}>← {t('World view')}</button>
            <span className="wmap-name">{t(zoomed)}</span>
          </div>
        )}
        <svg ref={svgRef} viewBox={FULL.join(' ')} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
          <title>{label}</title>
          <path className="wm-land" d={map.land} />
          {countries.map((c, i) => map.countries[c] && (
            <path key={c} className={'wm-served' + (active === c ? ' on' : '') + (zoomed === c ? ' sel' : '')} d={map.countries[c]} style={{ '--i': i }} onClick={() => pick(c)} onMouseEnter={() => setActive(c)} onMouseLeave={() => setActive(null)} />
          ))}
          {countries.map((c, i) => {
            const [x, y] = map.pins[c]
            return (
              <g key={c} className={'wm-pin' + (active === c ? ' on' : '') + (zoomed === c ? ' sel' : '')} style={{ '--i': i, transform: `translate(${x}px,${y}px) scale(var(--k,1))` }}
                tabIndex={0} role="button" aria-label={t(c)} onClick={() => pick(c)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(c) } }}
                onMouseEnter={() => setActive(c)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(c)} onBlur={() => setActive(null)}>
                <title>{t(c)}</title>
                <circle className="wm-ring" r="3" />
                <circle className="wm-ring r2" r="3" />
                <g className="wm-drop"><path d={PIN} /><circle cy="-11.5" r="2.4" /></g>
              </g>
            )
          })}
          {active && !zoomed && (() => {
            const [x, y] = map.pins[active]
            const k = vb.current[2] / map.w
            const w = t(active).length * 7 + 18
            const half = (w / 2) * k
            const cx = Math.min(Math.max(x, vb.current[0] + half + 2 * k), vb.current[0] + vb.current[2] - half - 2 * k)
            const cy = Math.max(y - 32 * k, vb.current[1] + 14 * k)
            return (
              <g className="wm-tip" style={{ transform: `translate(${cx}px,${cy}px) scale(${k})` }} pointerEvents="none">
                <rect x={-w / 2} y="-13" width={w} height="22" rx="11" />
                <text textAnchor="middle" y="2.5">{t(active)}</text>
              </g>
            )
          })()}
        </svg>
      </div>
      <ul className="wmap-list">
        {countries.map((c) => (
          <li key={c} className={(active === c ? 'on ' : '') + (zoomed === c ? 'sel' : '')} onMouseEnter={() => setActive(c)} onMouseLeave={() => setActive(null)}>
            <button type="button" aria-pressed={zoomed === c} onClick={() => pick(c)}>{t(c)}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
