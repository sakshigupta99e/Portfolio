import { motion, type Variants } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { hero as Q } from '../hero'
import symbol from '../assets/symbol.png'
import HeroSpace from './HeroSpace'
import BuilderCrab from './BuilderCrab'
import { startNameKerning } from './nameKerning'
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

/** The name with its kerning animation. The canvas is decoration; the text stays readable to screen readers. */
function KernedName({ ink }: { ink: string }) {
  const host = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const kerning = useRef<ReturnType<typeof startNameKerning> | null>(null)

  useEffect(() => {
    kerning.current = startNameKerning(host.current!, canvas.current!, ink)
    return () => kerning.current?.stop()
    // `ink` is left out on purpose: a colour change must not restart the loop
  }, [])
  useEffect(() => kerning.current?.setInk(ink), [ink])

  return (
    <span className="kern-name" ref={host}>
      <span className="kern-text">{Q.name}</span>
      <canvas ref={canvas} aria-hidden="true" />
    </span>
  )
}

/** Viewfinder frame around the photo. The REC dot and play button appear once `video` is set. */
function Media() {
  const [playing, setPlaying] = useState(false)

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
          {!Q.video ? (
            <div className="media-poster">{Q.photo && <img src={Q.photo} alt={Q.name} />}</div>
          ) : playing ? (
            <video src={Q.video} autoPlay controls playsInline onEnded={() => setPlaying(false)} />
          ) : (
            <button className="media-poster" onClick={() => setPlaying(true)} aria-label={`Play: ${Q.videoCaption}`}>
              {Q.photo && <img src={Q.photo} alt={Q.name} />}
            </button>
          )}
          {Q.video && (
            <div className="vf-overlay" aria-hidden="true">
              <span className="vf-rec"><i className="vf-dot" />REC 0:60</span>
              <span className="vf-play">
                <svg viewBox="0 0 12 14" width="16" height="18"><path d="M1 1l10 6-10 6z" fill="currentColor" /></svg>
              </span>
            </div>
          )}
        </div>
      </div>
      {Q.videoCaption && <figcaption className="media-caption">{Q.videoCaption}</figcaption>}
    </motion.figure>
  )
}

// "Home" in the header: already on this page, so go to its top instead of reloading
function toTop(e: React.MouseEvent) {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return
  e.preventDefault()
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
}

// The header stays at the top while the page scrolls; it gets its own background once it leaves the hero's top
function Header() {
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const read = () => setStuck(window.scrollY > 8)
    read()
    window.addEventListener('scroll', read, { passive: true })
    return () => window.removeEventListener('scroll', read)
  }, [])
  return (
    <header className={`site-head${stuck ? ' is-stuck' : ''}`}>
      <motion.nav
        className="nav container"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <a href="/" className="nav-name" aria-label={`${Q.name}, home`}>
          <img src={symbol} alt="" width="32" height="32" />
        </a>
        <span className="status-pill"><span className="status-dot" />{Q.status}</span>
        <div className="nav-links">
          {Q.nav.map((n) => (
            <a key={n.label} href={n.href} className="nav-link" {...(n.href === '/' ? { 'aria-current': 'page' as const, onClick: toTop } : {})}>{n.label}</a>
          ))}
        </div>
      </motion.nav>
    </header>
  )
}

export default function Hero() {
  const h = Q.headline
  const { t, next } = useTokens()

  return (
    <>
    <Header />
    <section className="hero">
      <HeroSpace />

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
            {t.ink ? (
              <KernedName ink={t.ink} />
            ) : (
              <>
                <span className={`greeting-name ${t.cls}`}>{Q.name}</span>
                <span className="guides" aria-hidden="true" />
              </>
            )}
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

          <motion.div className="ctas" variants={line} initial="hidden" animate="show" custom={6}>
            <a href={Q.ctaPrimary.href} className="btn btn-primary">
              {Q.ctaPrimary.label}
              <svg className="btn-arrow" width="36" height="12" viewBox="0 0 34 12" fill="none" aria-hidden="true">
                <path d="M0 6h32M27 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
            <a href={Q.ctaSecondary.href} className="btn btn-ghost" download>
              <svg className="btn-dl" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="btn-dl-arrow" d="M9 2v9M5.25 7.5 9 11.25 12.75 7.5" />
                <path d="M2.5 12v2.25A1.75 1.75 0 0 0 4.25 16h9.5a1.75 1.75 0 0 0 1.75-1.75V12" />
              </svg>
              {Q.ctaSecondary.label}
            </a>
          </motion.div>
        </div>

        <Media />
      </div>
    </section>
    </>
  )
}
