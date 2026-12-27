import { contact } from '../contact'
import './contact.css'

export default function Contact() {
  const h = contact.heading
  return (
    <section className="ct" id="contact" aria-labelledby="ct-h">
      <div className="container ct-inner">
        <div className="ct-grid">
          <div>
            <p className="ct-eyebrow">{contact.eyebrow}</p>
            <h2 className="ct-heading" id="ct-h">{h.plain} <em>{h.italic}</em></h2>
            <p className="ct-copy">{contact.copy}</p>
          </div>
          <ul className="ct-rows">
            {contact.rows.map((r) => (
              <li key={r.label}>
                <a
                  className={`ct-row ${r.primary ? 'primary' : ''}`}
                  href={r.href}
                  {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                >
                  <span className="ct-details">
                    <span className="ct-label">{r.label}</span>
                    <span className="ct-value">{r.value}</span>
                  </span>
                  <span className="ct-go" aria-hidden="true">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1 9 9 1M2.5 1H9v6.5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <footer className="ct-foot">
          <span className="ct-sign">{contact.signature}</span>
          <span>{contact.credit}</span>
        </footer>
      </div>
    </section>
  )
}
