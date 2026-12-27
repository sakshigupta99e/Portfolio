import { motion } from 'framer-motion'
import { path } from '../path'
import './path.css'

const ease = [0.22, 1, 0.36, 1] as const

export default function Path() {
  const h = path.heading
  return (
    <section className="pth" id="path">
      <div className="container">
        <motion.header
          className="pth-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease }}
        >
          <div className="pth-title">
            <p className="pth-eyebrow">{path.eyebrow}</p>
            <h2 className="pth-heading">{h.plain} <em>{h.italic}</em></h2>
          </div>
          {path.intro && <p className="pth-intro">{path.intro}</p>}
        </motion.header>

        <ol className="pth-list">
          {path.items.map((r, i) => (
            <motion.li
              key={r.id}
              className="pth-row"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ staggerChildren: 0.06, delayChildren: i * 0.08 }}
            >
              {/* dashed rule between rows, draws in from the left */}
              {i > 0 && <motion.span
                className="pth-rule"
                aria-hidden="true"
                variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, shown: { clipPath: 'inset(0 0% 0 0)' } }}
                transition={{ duration: 0.9, ease }}
              />}
              {[
                <span className="pth-company">{r.company}</span>,
                <span className="pth-logo">
                  <img src={r.logo.src} alt={r.logo.alt} width={r.logo.width} height={r.logo.height} />
                </span>,
                <span className="pth-role">{r.role}</span>,
                <span className="pth-dates">{r.dates}</span>,
              ].map((cell, k) => (
                <motion.div
                  key={k}
                  className="pth-cell"
                  variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.6, ease }}
                >
                  {cell}
                </motion.div>
              ))}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
