import React from 'react'
import faq from '../content/faq.json'
import { SectionTitle } from './Cosmos.jsx'

// Question-and-answer block (answer-engine friendly). The same data feeds the FAQPage structured data.
export default function Faq() {
  return (
    <section className="s-faq" aria-label="Frequently asked questions">
      <div className="wrap">
        <SectionTitle>Nadi Astrology Questions &amp; Answers</SectionTitle>
        <div className="faq">
          {faq.map((f) => (
            <details key={f.q}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
