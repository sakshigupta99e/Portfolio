import { motion, type Variants } from 'framer-motion'
import { useRef, useState } from 'react'
import { hero as Q } from '../hero'
import HeroSpace from './HeroSpace'
import BuilderCrab from './BuilderCrab'
import './hero.css'

const ease = [0.22, 1, 0.36, 1] as const

const line: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: 0.15 + i * 0.09 } }),
}

/** The "INTERFACE · surface" tag: click or press Enter to cycle design tokens. */
function useTokens() {
  const [i, setI] = useState(0)
  const t = Q.tokens[i]
  const next = () => setI((n) => (n + 1) % Q.tokens.length)
  return { t, next }
}

/** Viewfinder frame: REC dot, pulsing play button, and the video once it exists. */
function Media() {
  const [playing, setPlaying] = useState(false)
  const [note, setNote] = useState('')
  const timer = useRef<number | undefined>(undefined)

  const play = () => {
    if (!Q.video) {
      setNote('Video coming soon')
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setNote(''), 1600)
      return
    }
    setPlaying(true)
  }

  return (
    <motion.figure
      className={`media ${playing ? 'vf-playing' : ''}`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.5 }}
    >
      <div className="media-frame">
        {(['tl', 'tr', 'bl', 'br'] as const).map((c) => <span key={c} className={`corner ${c}`} />)}
        <div className="media-inner">
          {playing && Q.video ? (
            <video src={Q.video} autoPlay controls playsInline onEnded={() => setPlaying(false)} />
          ) : (
            <button className="media-poster" onClick={play} aria-label={`Play: ${Q.videoCaption}`}>
              {Q.photo && <img src={Q.photo} alt={Q.name} />}
            </button>
          )}
          <div className={`vf-overlay ${note ? 'noting' : ''}`}>
            <span className="vf-rec"><i className="vf-dot" />REC 0:60</span>
            <span className="vf-play" aria-hidden="true">
              <svg viewBox="0 0 12 14" width="16" height="18"><path d="M1 1l10 6-10 6z" fill="currentColor" /></svg>
            </span>
            <span className="vf-note" role="status">{note}</span>
          </div>
        </div>
      </div>
      <figcaption className="media-caption">{Q.videoCaption}</figcaption>
    </motion.figure>
  )
}

export default function Hero() {
  const h = Q.headline
  const { t, next } = useTokens()

  return (
    <section className="hero">
      <HeroSpace />

      <motion.nav
        className="nav container"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <a href="/" className="nav-name">{Q.name}</a>
        <span className="status-pill"><span className="status-dot" />{Q.status}</span>
        <div className="nav-links">
          {Q.nav.map((n) => <a key={n.label} href={n.href} className="nav-link">{n.label}</a>)}
        </div>
      </motion.nav>

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.span
            className="tag"
            variants={line}
            initial="hidden"
            animate="show"
            custom={0}
            role="button"
            tabIndex={0}
            aria-label={`Design token: ${t.a}, ${t.b}. Activate to show the next token.`}
            onClick={next}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next() }
            }}
          >
            <span className="tag-swatch" style={{ background: t.swatch }} />
            <span className="tag-a">{t.a}</span>
            <span className="tag-dot" />
            <span className="tag-b">{t.b}</span>
          </motion.span>

          <motion.p className="greeting" variants={line} initial="hidden" animate="show" custom={1}>
            <span className="greeting-small">{Q.greeting}</span>{' '}
            <span className={`greeting-name ${t.cls}`}>{Q.name}</span>
          </motion.p>

          <h1 className="headline">
            <motion.span className="hl-line" variants={line} initial="hidden" animate="show" custom={2}>
              {h.line1}
            </motion.span>
            <motion.span className="hl-line" variants={line} initial="hidden" animate="show" custom={3}>
              {h.line2}{' '}
              <span className="select-box">
                <BuilderCrab />
                <motion.span
                  className="select-frame"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  transition={{ duration: 0.7, ease, delay: 1 }}
                />
                {(['tl', 'tr', 'bl', 'br'] as const).map((c, i) => (
                  <motion.i
                    key={c}
                    className={`handle ${c}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.5 + i * 0.06, type: 'spring', stiffness: 500, damping: 18 }}
                  />
                ))}
                <em className="boxed-word">{h.boxed}</em>
              </span>
            </motion.span>
            <motion.span className="hl-line" variants={line} initial="hidden" animate="show" custom={4}>
              {h.line3}{' '}
              <span className="marker">
                <motion.span
                  className="marker-ink"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease, delay: 1.7 }}
                />
                <em className="marker-word">{h.highlight}</em>
              </span>
            </motion.span>
          </h1>

          <motion.p className="sub" variants={line} initial="hidden" animate="show" custom={5}>{Q.sub}</motion.p>

          <motion.div
            className="redline"
            aria-hidden="true"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: 2.1, duration: 0.5, ease }}
          >
            <span className="redline-bar" />
            <span className="redline-num">36</span>
          </motion.div>

          <motion.div className="ctas" variants={line} initial="hidden" animate="show" custom={6}>
            <a href={Q.ctaPrimary.href} className="btn btn-primary">
              {Q.ctaPrimary.label}
              <svg className="btn-arrow" width="34" height="12" viewBox="0 0 34 12" fill="none" aria-hidden="true">
                <path d="M0 6h32M27 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
            <a href={Q.ctaSecondary.href} className="btn btn-ghost" download>{Q.ctaSecondary.label}</a>
          </motion.div>
        </div>

        <Media />
      </div>
    </section>
  )
}
