import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { beliefs, type Belief } from '../beliefs'
import './beliefs.css'

const ease = [0.22, 1, 0.36, 1] as const
const isVideo = (s: string) => /\.(mp4|webm|mov)(\?|$)/i.test(s)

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

function Media({ m }: { m: Belief['media'] }) {
  const still = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  // Only play while on screen: saves battery and keeps the page calm.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [still])
  if (isVideo(m.src) && !still) {
    return <video ref={ref} src={m.src} poster={m.poster} muted loop playsInline preload="metadata" aria-label={m.alt} />
  }
  return <img src={isVideo(m.src) ? m.poster ?? m.src : m.src} alt={m.alt} />
}

export default function Beliefs() {
  const h = beliefs.heading
  const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, ease },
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
                <h3 className="bf-title">{b.title}</h3>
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
