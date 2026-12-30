import React, { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { nav } from '../data.js'
import { useLang } from '../i18n/index.jsx'

export default function Nav() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const [stuck, setStuck] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); setSub(false) }, [pathname])
  const bar = useRef(null)

  useEffect(() => {
    const on = () => {
      setStuck(window.scrollY > 160)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    const first = requestAnimationFrame(on)
    window.addEventListener('scroll', on, { passive: true })
    return () => { cancelAnimationFrame(first); window.removeEventListener('scroll', on) }
  }, [])

  return (
    <nav className={'nav' + (stuck ? ' stuck' : '')}>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="bars"><i /><i /><i /></span><em>{t('Menu')}</em>
      </button>
      <ul className={open ? 'open' : ''}>
        {nav.map((n) =>
          n.children ? (
            <li key={n.label} className="has" onMouseEnter={() => setSub(true)} onMouseLeave={() => setSub(false)}>
              <button className="navlink" aria-haspopup="true" aria-expanded={sub} onClick={() => setSub(!sub)}>
                {t(n.label)}<svg viewBox="0 0 10 6" width="9" height="6"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              </button>
                <div className={'sub' + (sub ? ' open' : '')}>
                  {n.children.map((c) => <Link key={c.label} to={c.href}>{t(c.label)}</Link>)}
                </div>
            </li>
          ) : (
            <li key={n.label}><NavLink className={({ isActive }) => 'navlink' + (isActive ? ' on' : '')} to={n.href} end={n.end}>{t(n.label)}</NavLink></li>
          )
        )}
      </ul>
      <span ref={bar} className="progress" style={{ transform: 'scaleX(0)' }} />
    </nav>
  )
}
