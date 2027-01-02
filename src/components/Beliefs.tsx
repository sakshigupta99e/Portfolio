import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { beliefs, type Belief } from '../beliefs'
import { startQuietCard } from './quiet-card.js'
import { startTerraces } from './terraces.js'
import './beliefs.css'
import './beliefAnimations.css'

const ease = [0.22, 1, 0.36, 1] as const
const isVideo = (s: string) => /\.(mp4|webm|mov)(\?|$)/i.test(s)

/** '*Find* the problem' becomes <strong>Find</strong> the problem. */
const emphasise = (s: string) =>
  s.split('*').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [still, setStill] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setStill(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return still
}

/* The drawn animations. Each start function returns its own clean-up. */
const drawn: Record<string, { cls: string; role: string; start: (el: HTMLElement) => () => void }> = {
  'quiet-card': { cls: 'qc', role: 'img', start: startQuietCard },
  terraces: { cls: 'tc', role: 'group', start: startTerraces },
}

function Drawn({ name, alt }: { name: string; alt: string }) {
  const el = useRef<HTMLDivElement>(null)
  const { cls, role, start } = drawn[name]
  useEffect(() => start(el.current!), [start])
  return <div ref={el} className={cls} role={role} aria-label={alt} />
}

function Media({ m }: { m: Belief['media'] }) {
  const still = useReducedMotion()
  if (drawn[m.src]) return <Drawn name={m.src} alt={m.alt} />
  if (isVideo(m.src) && !still) {
    return <video src={m.src} poster={m.poster} autoPlay muted loop playsInline aria-label={m.alt} />
  }
  return <img src={isVideo(m.src) ? m.poster ?? m.src : m.src} alt={m.alt} />
}

export default function Beliefs() {
  const h = beliefs.heading
  const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease },
  }
  return (
    <section className="bf" id="beliefs">
      <div className="container">
        <motion.header className="bf-head" {...reveal}>
          <p className="bf-eyebrow">{beliefs.eyebrow}</p>
          <h2 className="bf-heading">{h.plain} <em>{h.italic}</em></h2>
        </motion.header>
        <ol className="bf-list">
          {beliefs.items.map((b) => (
            <motion.li key={b.num} className={`bf-row ${b.flip ? 'flip' : ''}`} {...reveal}>
              <div className="bf-text">
                <p className="bf-num">{b.num}</p>
                <h3 className="bf-title">{b.title.map((l) => <span key={l} className="bf-line">{emphasise(l)} </span>)}</h3>
              </div>
              <div className="bf-media" style={{ ['--ar' as string]: b.media.ar, ['--bg' as string]: b.media.bg }}>
                <Media m={b.media} />
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
