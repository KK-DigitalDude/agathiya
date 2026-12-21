import React from 'react'
import { Wheel, Reveal } from './Cosmos.jsx'

export function PageHero({ title }) {
  return (
    <div className="phero">
      <Wheel className="phero-wheel" />
      <div className="wrap">
        <Reveal as="h1" y={18}>{title}</Reveal>
        <div className="ornament" aria-hidden="true"><i /></div>
      </div>
    </div>
  )
}
