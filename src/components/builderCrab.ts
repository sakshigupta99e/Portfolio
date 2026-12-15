// A little pixel crab that stands on the headline and works through a loop of jobs:
// hammer a nail, saw a plank, drive a screw, weld with a mask on, and roll paint.
// Plain SVG updated each frame. No dependencies.

export type BuilderCrabOptions = {
  /** Body colour. */
  body?: string
  /** Eyes, belt and mask. */
  dark?: string
  /** Screwdriver handle, paint and other highlights. */
  accent?: string
  /** Seconds per job. */
  jobLength?: number
}

const JOBS = ['hammer', 'saw', 'screw', 'weld', 'paint'] as const

// Units: 1 = one "pixel" of the crab. Feet stand on y = 0.
const VIEW = { x: -9, y: -13.5, w: 24, h: 14 }
const SHOULDER = { x: 6, y: -4.5 }
const SPARKS = 14

const rect = (k: string, x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect data-k="${k}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`

// Small seeded noise so the sparks and dust look random but never jump between frames.
const noise = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const deg = (r: number) => (r * 180) / Math.PI

export function createBuilderCrab(host: HTMLElement, options: BuilderCrabOptions = {}) {
  const body = options.body ?? '#D97757'
  const dark = options.dark ?? '#2B2420'
  const accent = options.accent ?? '#3E8F84'
  const jobLength = options.jobLength ?? 3.4
  const steel = '#A7AFB6'
  const steelDark = '#6E767D'
  const wood = '#9A6644'
  const woodLight = '#C08A60'
  const glow = '#FFB25B'

  host.innerHTML =
    `<svg viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="100%" height="100%" shape-rendering="crispEdges" aria-hidden="true" style="overflow:visible;display:block">` +
    // things on the ground, behind the crab
    rect('nail', 9.7, -1.2, 0.8, 1.2, steelDark) +
    rect('nailHead', 9.3, -1.4, 1.6, 0.35, steel) +
    rect('plank', 8, -0.8, 6.5, 0.8, wood) +
    rect('plankTop', 8, -0.8, 6.5, 0.2, woodLight) +
    rect('screwHead', 8, -0.35, 1.2, 0.35, steel) +
    rect('stripe', 8.6, -0.3, 0, 0.3, accent) +
    `<g data-k="dust">${Array.from({ length: SPARKS }, (_, i) => rect(`d${i}`, 0, 0, 0.4, 0.4, woodLight)).join('')}</g>` +
    // the crab
    `<g data-k="crab">` +
    [-5, -3, 2, 4].map((x, i) => rect(`leg${i}`, x, -2, 1, 2, body)).join('') +
    rect('armL', -8, -5.5, 2, 2, body) +
    rect('torso', -6, -10, 12, 8, body) +
    rect('belt', -6, -4.6, 12, 0.8, dark) +
    rect('buckle', -0.8, -4.6, 1.6, 0.8, steel) +
    rect('pouchL', -5.6, -3.8, 2, 1.4, wood) +
    rect('pouchR', 3.6, -3.8, 2, 1.4, wood) +
    rect('eyeL', -4, -8, 1, 2, dark) +
    rect('eyeR', 3, -8, 1, 2, dark) +
    rect('stem', -0.25, -11.6, 0.5, 1.6, accent) +
    rect('bulb', -0.8, -12.6, 1.6, 1, '#F2B8A2') +
    `<g data-k="mask">` +
    rect('maskBody', -5, -10.4, 10, 4.8, dark) +
    rect('visor', -4.2, -8.7, 8.4, 1.3, glow) +
    `</g>` +
    // right arm and whatever it holds turn around the shoulder
    `<g data-k="armR">` +
    rect('arm', 0, -1, 2, 2, body) +
    `<g data-k="hammer">${rect('hH', 1.6, -0.25, 4.6, 0.5, wood)}${rect('hHead', 5.6, -1.3, 1.1, 2.6, steel)}</g>` +
    `<g data-k="saw">${rect('sH', 1.4, -0.6, 1.4, 1.2, wood)}${rect('sB', 2.8, -0.5, 4.6, 1.1, steel)}` +
    Array.from({ length: 6 }, (_, i) => rect(`sT${i}`, 3 + i * 0.75, 0.6, 0.4, 0.3, steelDark)).join('') +
    `</g>` +
    `<g data-k="torch">${rect('tB', 1.6, -0.35, 3.6, 0.7, steel)}${rect('tN', 5.2, -0.25, 0.8, 0.5, dark)}</g>` +
    `<g data-k="pole">${rect('pB', 1.6, -0.2, 3.6, 0.4, steelDark)}</g>` +
    `</g>` +
    `</g>` +
    // tools held out in front, drawn in ground space
    `<g data-k="driver">${rect('dH', -0.7, -4.2, 1.4, 2, accent)}${rect('dS', -0.2, -2.2, 0.4, 2, steel)}${rect('dL', -0.7, -4.2, 0.4, 2, '#7FC2B8')}</g>` +
    `<g data-k="roller">${rect('rC', -1.1, -1.1, 2.2, 1.1, accent)}${rect('rL', -1.1, -1.1, 2.2, 0.3, '#7FC2B8')}</g>` +
    `<circle data-k="flare" cx="0" cy="0" r="1.6" fill="${glow}" opacity="0" shape-rendering="auto"/>` +
    `<g data-k="sparks">${Array.from({ length: SPARKS }, (_, i) => rect(`p${i}`, 0, 0, 0.5, 0.5, i % 3 ? glow : '#FFF1C9')).join('')}</g>` +
    `</svg>`

  const el = (k: string) => host.querySelector(`[data-k="${k}"]`) as SVGElement
  const set = (e: Element, attrs: Record<string, string | number>) => {
    for (const a in attrs) e.setAttribute(a, String(attrs[a]))
  }
  const show = (e: Element, on: boolean | number) => e.setAttribute('opacity', String(+on))

  const parts = {
    crab: el('crab'), armR: el('armR'), mask: el('mask'), visor: el('visor'),
    eyeL: el('eyeL'), eyeR: el('eyeR'), bulb: el('bulb'),
    hammer: el('hammer'), saw: el('saw'), torch: el('torch'), pole: el('pole'),
    driver: el('driver'), driverLine: el('dL'), roller: el('roller'),
    nail: el('nail'), nailHead: el('nailHead'), plank: el('plank'), plankTop: el('plankTop'),
    screwHead: el('screwHead'), stripe: el('stripe'), flare: el('flare'),
    sparks: Array.from({ length: SPARKS }, (_, i) => el(`p${i}`)),
    dust: Array.from({ length: SPARKS }, (_, i) => el(`d${i}`)),
  }

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let visible = true
  const startedAt = performance.now()

  const render = (seconds: number) => {
    const loop = jobLength * JOBS.length
    const time = ((seconds % loop) + loop) % loop
    const jobIndex = Math.floor(time / jobLength)
    const job = JOBS[jobIndex]
    const local = time - jobIndex * jobLength // seconds into this job
    const cycle = Math.floor(seconds / loop) * JOBS.length + jobIndex // changes every job, for noise

    // A small hop when it switches jobs, then gentle breathing.
    const hop = local < 0.4 ? Math.sin((local / 0.4) * Math.PI) * 0.9 : 0
    const breathe = Math.sin(seconds * 2.4) * 0.12
    let lean = 0
    let arm = 0 // degrees, + points down
    let recoil = 0

    // Hide everything job-specific; each job turns on what it needs.
    for (const k of ['hammer', 'saw', 'torch', 'pole', 'driver', 'roller', 'nail', 'nailHead', 'plank', 'plankTop', 'screwHead', 'stripe'] as const) show(parts[k], 0)
    parts.sparks.forEach((s) => show(s, 0))
    parts.dust.forEach((d) => show(d, 0))
    set(parts.flare, { opacity: 0 })
    let maskOn = 0

    const work = clamp01((local - 0.45) / (jobLength - 0.75)) // 0..1 through the working part

    if (job === 'hammer') {
      show(parts.hammer, 1); show(parts.nail, 1); show(parts.nailHead, 1)
      const beat = (local * 2.2) % 1 // 2.2 strikes a second
      const swing = beat < 0.7 ? 1 - beat / 0.7 : (beat - 0.7) / 0.3 // 1 = raised, 0 = strike
      arm = local < 0.45 ? -50 : -50 + 90 * (1 - swing)
      recoil = swing < 0.08 ? 0.25 : 0
      const sink = Math.min(1, work * 1.05)
      const nailTop = -1.2 + sink * 0.9
      set(parts.nail, { y: nailTop, height: -nailTop })
      set(parts.nailHead, { y: nailTop - 0.35 })
      if (swing < 0.12) parts.dust.slice(0, 5).forEach((d, i) => {
        show(d, 1 - swing * 8)
        set(d, { x: 10.1 + (noise(i + cycle) - 0.5) * 2.4, y: -0.6 - noise(i * 3 + cycle) * 0.8, fill: steel })
      })
    } else if (job === 'saw') {
      show(parts.saw, 1); show(parts.plank, 1); show(parts.plankTop, 1)
      arm = 34
      const stroke = local < 0.45 ? 0 : Math.sin(local * 13) * 0.9
      set(parts.saw, { transform: `translate(${stroke} 0)` })
      lean = stroke * 0.12
      parts.dust.forEach((d, i) => {
        const life = (local * 1.6 + noise(i)) % 1
        show(d, local > 0.45 ? 1 - life : 0)
        set(d, { x: 10.6 + (noise(i * 7) - 0.3) * 2.2, y: -0.6 + life * 0.6 - Math.sin(life * Math.PI) * 1.4, fill: woodLight })
      })
    } else if (job === 'screw') {
      show(parts.driver, 1); show(parts.screwHead, 1)
      arm = 23 // hand on the handle
      const press = local < 0.45 ? 0 : 0.25 + Math.sin(local * 9) * 0.15
      const twist = Math.floor(local * 12) % 2 // flick the highlight side to side, reads as turning
      set(parts.driver, { transform: `translate(8.6 ${-0.15 + press})` })
      set(parts.driverLine, { x: twist ? 0.3 : -0.7 })
      set(parts.screwHead, { y: -0.35 + work * 0.25, height: 0.35 - work * 0.25 })
    } else if (job === 'weld') {
      show(parts.torch, 1)
      maskOn = clamp01(local / 0.35) * clamp01((jobLength - local) / 0.3)
      arm = 30
      const tipX = SHOULDER.x + Math.cos((arm * Math.PI) / 180) * 6
      const tipY = SHOULDER.y + Math.sin((arm * Math.PI) / 180) * 6
      const flicker = 0.55 + noise(Math.floor(seconds * 30)) * 0.45
      const welding = local > 0.45 && local < jobLength - 0.3
      set(parts.flare, { cx: tipX, cy: tipY, opacity: welding ? flicker * 0.45 : 0, r: 1.2 + flicker })
      set(parts.visor, { fill: welding ? `rgba(255,178,91,${0.55 + flicker * 0.45})` : '#4F5E63' })
      if (welding) parts.sparks.forEach((s, i) => {
        const life = (seconds * 2.2 + noise(i)) % 1
        const dir = -2.6 + noise(i * 13) * 2.2 // mostly up and outwards
        const speed = 2 + noise(i * 5) * 2.5
        show(s, 1 - life)
        set(s, { x: tipX + Math.cos(dir) * speed * life, y: tipY + Math.sin(dir) * speed * life + 5 * life * life })
      })
    } else {
      show(parts.pole, 1); show(parts.roller, 1); show(parts.stripe, 1)
      const roll = local < 0.45 ? 0 : 0.5 - 0.5 * Math.cos((local - 0.45) * 2.2) // back and forth
      const rx = 9.6 + roll * 4.4
      // aim the arm at the roller so the pole always meets it
      arm = deg(Math.atan2(-0.6 - SHOULDER.y, rx - SHOULDER.x))
      set(parts.roller, { transform: `translate(${rx} 0)` })
      const reach = Math.hypot(rx - SHOULDER.x, -0.6 - SHOULDER.y)
      set(el('pB'), { width: Math.max(0, reach - 1.6) })
      const furthest = local - 0.45 > Math.PI / 2.2 ? 1 : roll // paint stays where the roller has been
      set(parts.stripe, { width: 9.6 + furthest * 4.4 + 1.1 - 8.6 })
    }

    // Blink every few seconds (not while the mask is down).
    const blink = (seconds % 3.7) < 0.12 ? 0.15 : 1
    for (const eye of [parts.eyeL, parts.eyeR]) set(eye, { height: 2 * blink, y: -8 + 2 * (1 - blink) })
    set(parts.mask, { opacity: maskOn, transform: `translate(0 ${(1 - maskOn) * -2})` })
    set(parts.bulb, { opacity: 0.6 + 0.4 * Math.sin(seconds * 4) })
    set(parts.armR, { transform: `translate(${SHOULDER.x} ${SHOULDER.y}) rotate(${arm})` })
    set(parts.crab, { transform: `translate(0 ${recoil - hop}) rotate(${lean}) scale(1 ${1 + breathe * 0.15 - recoil * 0.06})` })
  }

  const loop = (now: number) => {
    frame = 0
    if (!visible || document.hidden) return
    render((now - startedAt) / 1000)
    frame = requestAnimationFrame(loop)
  }
  const start = () => {
    if (motionQuery.matches) { cancelAnimationFrame(frame); frame = 0; render(jobLength * 0.6); return } // a still pose, hammer raised
    if (!frame) frame = requestAnimationFrame(loop)
  }

  const viewObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start() })
  viewObserver.observe(host)
  const onVisibility = () => { if (!document.hidden) start() }
  document.addEventListener('visibilitychange', onVisibility)
  motionQuery.addEventListener('change', start)
  start()

  return () => {
    cancelAnimationFrame(frame)
    viewObserver.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    motionQuery.removeEventListener('change', start)
    host.innerHTML = ''
  }
}
