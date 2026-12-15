import { useEffect, useRef, useState } from 'react'
import './contact.css'

const EMAIL = 'isakshigupta9@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/sakshi-gupta-378ab3155/'
const PHONE_DISPLAY = '+91 89693 68588'
const PHONE_TEL = '+918969368588'

function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text))
  fallbackCopy(text)
  return Promise.resolve()
}

function fallbackCopy(text: string) {
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  try {
    document.execCommand('copy')
  } catch {
    /* nothing else to try */
  }
  area.remove()
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopy = () => {
    copyText(EMAIL).then(() => {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <section className="ct" id="contact" aria-labelledby="ct-h">
      <div className="container">
        <div className="ct-card">
          <div className="ct-grid">
            <div>
              <p className="ct-eyebrow">— Contact</p>
              <h2 className="ct-title" id="ct-h">
                Say <em>hello!!</em>
              </h2>
              <p className="ct-lede">Have a product to shape or a problem to untangle? I&rsquo;d love to hear about it.</p>
            </div>
            <ul className="ct-rows">
              <li className="ct-row">
                <span className="ct-label">Email</span>
                <span className="ct-value">{EMAIL}</span>
                <button className={`ct-btn${copied ? ' is-done' : ''}`} type="button" onClick={onCopy}>
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </li>
              <li className="ct-row">
                <span className="ct-label">LinkedIn</span>
                <span className="ct-value">sakshi-gupta</span>
                <a className="ct-btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  Open profile
                </a>
              </li>
              <li className="ct-row">
                <span className="ct-label">Phone</span>
                <span className="ct-value">{PHONE_DISPLAY}</span>
                <a className="ct-btn" href={`tel:${PHONE_TEL}`}>
                  Call
                </a>
              </li>
            </ul>
          </div>
          <div className="ct-foot">
            <span>Made with</span>
            <span>Designed by hand, built with Claude.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
