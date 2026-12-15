import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { proof } from '../proof'
import quote from '../assets/proof/quote.svg'
import arrowLeft from '../assets/proof/arrow-left.svg'
import arrowRight from '../assets/proof/arrow-right.svg'
import './proof.css'

export default function Proof() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const items = proof.items

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[]

  // Which card is closest to the left edge of the track.
  const current = useCallback(() => {
    const t = track.current
    if (!t) return 0
    let best = 0
    let d = Infinity
    cards().forEach((c, i) => {
      const x = Math.abs(c.offsetLeft - t.offsetLeft - t.scrollLeft)
      if (x < d) { d = x; best = i }
    })
    return best
  }, [])

  const go = (i: number) => {
    const t = track.current
    const list = cards()
    if (!t || !list.length) return
    i = Math.max(0, Math.min(list.length - 1, i))
    t.scrollTo({ left: list[i].offsetLeft - t.offsetLeft })
  }

  const sync = useCallback(() => {
    const t = track.current
    if (!t) return
    const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2
    setActive(end ? items.length - 1 : current())
    setAtStart(t.scrollLeft <= 2)
    setAtEnd(end)
  }, [current, items.length])

  useEffect(() => {
    const t = track.current
    if (!t) return
    let raf = 0
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync) }
    t.addEventListener('scroll', onScroll, { passive: true })
    const ro = new ResizeObserver(sync)
    ro.observe(t)
    sync()
    return () => { t.removeEventListener('scroll', onScroll); ro.disconnect(); cancelAnimationFrame(raf) }
  }, [sync])

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1) }
  }

  return (
    <section className="sp" id="proof" aria-labelledby="sp-h">
      <div className="container">
        <div className="sp-head">
          <h2 className="sp-heading" id="sp-h">{proof.heading.plain} <em>{proof.heading.italic}</em></h2>
          <div className="sp-quote" aria-hidden="true"><img src={quote} alt="" /><img src={quote} alt="" /></div>
        </div>
        <div className="sp-stage">
          <button className="sp-arrow prev" type="button" aria-label="Previous testimonial" disabled={atStart} onClick={() => go(current() - 1)}>
            <img src={arrowLeft} alt="" />
          </button>
          <div className="sp-track" ref={track} tabIndex={0} role="region" aria-label="Testimonials, scroll sideways" onKeyDown={onKey}>
            {items.map((t, i) => (
              <figure key={t.name} className="sp-card" aria-label={`${i + 1} of ${items.length}`}>
                <blockquote className="sp-text">{t.text}</blockquote>
                <figcaption className="sp-by"><p>{t.name}</p><p>{t.role}</p></figcaption>
              </figure>
            ))}
          </div>
          <button className="sp-arrow next" type="button" aria-label="Next testimonial" disabled={atEnd} onClick={() => go(current() + 1)}>
            <img src={arrowRight} alt="" />
          </button>
        </div>
        <div className="sp-dots">
          {items.map((t, i) => (
            <button
              key={t.name}
              className="sp-dot"
              type="button"
              aria-label={`Show testimonial ${i + 1}, ${t.name}`}
              aria-current={i === active}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
