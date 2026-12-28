import React from 'react'
import { Reveal } from './Cosmos.jsx'
import { Link } from 'react-router-dom'
import { services } from '../data.js'
import { useLang } from '../i18n/index.jsx'

const T = (s) => s + '\uFE0E'

export default function Services() {
  const { t } = useLang()
  return (
    <div className="svcs">
      {services.map((s, i) => (
        <Reveal as={Link} key={s.title} to={s.href} className="scard" delay={(i % 4) * 0.09} y={40}>
          <span className="sframe">
            <span className="sphoto"><img src={s.img} alt={`${t(s.title)} – Sivasamy Siva Nadi, Chennai`} width="250" height="250" loading="lazy" decoding="async" /><span className="snum num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span></span>
            <span className="sbody">
              <h3>{t(s.title)}</h3>
              <span className="cta">{t('Read more')}<svg viewBox="0 0 24 10" width="24" height="10" aria-hidden="true"><path d="M0 5h22M18 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span>
            </span>
          </span>
        </Reveal>
      ))}
    </div>
  )
}
