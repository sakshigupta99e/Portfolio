import { motion } from 'framer-motion'
import { useRef, useState, type PointerEvent, type MouseEvent } from 'react'
import { caseFiles, type CaseFile } from '../caseFiles'
import './caseFiles.css'

const ease = [0.22, 1, 0.36, 1] as const

// Links without a target yet shouldn't jump to the top of the page.
const noJump = (href?: string) => (e: MouseEvent) => { if (!href) e.preventDefault() }

function FlipIcon() {
  return (
    <svg className="cf-flip-icon" viewBox="523 771 18 18" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M532.131 787.05L525.812 780.75H527.949L533.199 786L536.949 782.25H534.999V780.75H539.499V785.25H537.999V783.3L534.249 787.05C533.962 787.338 533.609 787.481 533.19 787.481C532.771 787.481 532.418 787.338 532.131 787.05ZM524.499 779.25V774.75H525.999V776.7L529.749 772.95C530.037 772.663 530.39 772.519 530.809 772.519C531.227 772.519 531.581 772.663 531.868 772.95L538.187 779.25H536.049L530.799 774L527.049 777.75H528.999V779.25H524.499Z" />
    </svg>
  )
}

function Arrow() {
  return (
    <svg className="cf-arrow" width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
    </svg>
  )
}

function Card({ c, index }: { c: CaseFile; index: number }) {
  const [flipped, setFlipped] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const setTilt = (rx: string, ry: string) => {
    ref.current?.style.setProperty('--rx', rx)
    ref.current?.style.setProperty('--ry', ry)
  }

  // gentle tilt toward the cursor
  const onMove = (e: PointerEvent) => {
    const el = ref.current
    if (!el || flipped || e.pointerType !== 'mouse') return
    const b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5
    const y = (e.clientY - b.top) / b.height - 0.5
    setTilt(`${-y * 4}deg`, `${x * 5}deg`)
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }

  const flip = (to: boolean) => {
    setTilt('0deg', '0deg')
    setFlipped(to)
  }

  return (
    <motion.article
      className={`cf-card ${c.theme}`}
      style={{ ['--card-bg' as string]: c.bg, ['--btn-line' as string]: c.btnLine }}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease, delay: (index % 2) * 0.12 }}
    >
      <div ref={ref} className="cf-tilt" onPointerMove={onMove} onPointerLeave={() => setTilt('0deg', '0deg')}>
        <div className={`cf-inner ${flipped ? 'is-flipped' : ''}`}>
          {/* front */}
          <div className="cf-face cf-front" aria-hidden={flipped}>
            <span className="cf-glare" />
            <div className="cf-top">
              <ul className="cf-tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {c.logo && (
                <div className="cf-logo">
                  <img src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} />
                </div>
              )}
            </div>
            <h3 className="cf-title">{c.title}</h3>
            <div className="cf-bottom">
              <p className="cf-summary">{c.summary}</p>
              <div className="cf-actions">
                {c.comingSoon ? (
                  <span className="cf-btn is-static">Coming Soon</span>
                ) : (
                  <>
                    <a className="cf-btn cf-main" href={c.href || '#'} onClick={noJump(c.href)} tabIndex={flipped ? -1 : 0}>{c.cta ?? 'See the real numbers'}<Arrow /></a>
                    {c.back && (
                      <button className="cf-btn" onClick={() => flip(true)} tabIndex={flipped ? -1 : 0}>
                        <FlipIcon /> Flip
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* back: the story */}
          {c.back && (
            <div className="cf-face cf-back" style={{ ['--accent' as string]: c.accent }} aria-hidden={!flipped}>
              <div className="cf-story">
                <h4>The brief</h4>
                <p>{c.back.brief}</p>
                <h4>What was underneath</h4>
                <p>{c.back.under}</p>
                <h4>What we did</h4>
                <ul>{c.back.did.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
              <div className="cf-bottom cf-back-bottom">
                <p className="cf-role">My Role: {c.back.role}</p>
                <div className="cf-actions">
                  <a className="cf-btn cf-main" href={c.href || '#'} onClick={noJump(c.href)} tabIndex={flipped ? 0 : -1}>{c.cta ?? 'See the real numbers'}<Arrow /></a>
                  <button className="cf-btn" onClick={() => flip(false)} tabIndex={flipped ? 0 : -1}>
                    <FlipIcon /> Flip
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function CaseFiles() {
  const h = caseFiles.heading
  return (
    <section className="cf" id="work">
      <div className="container">
        <motion.header
          className="cf-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="cf-eyebrow">{caseFiles.eyebrow}</p>
          <h2 className="cf-heading">{h.plain} <em>{h.italic}</em></h2>
        </motion.header>
        <div className="cf-grid">
          {caseFiles.items.map((c, i) => <Card key={c.id} c={c} index={i} />)}
        </div>
      </div>
    </section>
  )
}
