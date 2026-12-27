import { useEffect, useRef } from 'react'
import { proof } from '../proof'
import quote from '../assets/proof/quote.svg'
import { hangAndSwing } from './hang-and-swing.js'
import './proof.css'

export default function Proof() {
  const stage = useRef<HTMLDivElement>(null)

  // The paper clip carousel adds its own clip, dots and arrows around the cards.
  useEffect(() => {
    const carousel = hangAndSwing(stage.current)
    return () => carousel.destroy()
  }, [])

  return (
    <section className="sp" id="proof" aria-labelledby="sp-h">
      <div className="container">
        <div className="sp-head">
          <h2 className="sp-heading" id="sp-h">{proof.heading.plain} <em>{proof.heading.italic}</em></h2>
          <div className="sp-quote" aria-hidden="true"><img src={quote} alt="" /><img src={quote} alt="" /></div>
        </div>
      </div>
      {/* Full width, so the previous and next cards show at the sides. Only cards may go inside. */}
      <div ref={stage}>
        {proof.items.map((t) => (
          <figure key={t.name} className="sp-card">
            <blockquote className="sp-text">{t.text}</blockquote>
            <figcaption className="sp-by"><p>{t.name}</p><p>{t.role}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
