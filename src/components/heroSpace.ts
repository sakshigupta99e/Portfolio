// Hero background: twinkling dust, half-ellipse orbits and comet streams that
// rise from the edges of the hero and converge on one anchor point (by default
// the status pill in the nav). Plain canvas 2D, no dependencies.

export type HeroSpaceOptions = {
  /** Element the orbits and streams centre on. Falls back to top-centre. */
  anchor?: () => HTMLElement | null
  /** Main stream and orbit colour, as "r,g,b". */
  ink?: string
  /** Colour of the bright head on most streams, as "r,g,b". */
  head?: string
  /** Colour of the rare accent streams, as "r,g,b". */
  accent?: string
  /** Dust colour, as "r,g,b". */
  dust?: string
  dustCount?: number
  streamCount?: number
  orbitCount?: number
}

type Mote = { x: number; y: number; depth: number; phase: number }
type Stream = {
  sx: number; sy: number // start, on an edge
  cx: number; cy: number // bend point of the curve
  progress: number // 0..1 along the curve
  speed: number // progress per 60fps frame
  tail: number // tail length, as a share of the curve
  strength: number // peak opacity
  width: number
  accent: boolean
}

const DEFAULTS = {
  ink: '11,87,208',
  head: '26,115,232',
  accent: '251,188,4',
  dust: '32,33,36',
  dustCount: 220,
  streamCount: 40,
  orbitCount: 4,
}

// Height / width of each ring: between an oval and a circle.
const RING_ROUNDNESS = 0.86

export function createHeroSpace(canvas: HTMLCanvasElement, section: HTMLElement, options: HeroSpaceOptions = {}) {
  const o = { ...DEFAULTS, ...options }
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  let still = motionQuery.matches
  let width = 0
  let height = 0
  let motes: Mote[] = []
  let streams: Stream[] = []
  let visible = true
  let frame = 0
  let lastTime = 0

  const rand = (min: number, max: number) => min + Math.random() * (max - min)

  // Where everything converges, in section coordinates.
  const anchorPoint = () => {
    const box = section.getBoundingClientRect()
    const el = o.anchor?.()
    if (el) {
      const a = el.getBoundingClientRect()
      return { x: a.left + a.width / 2 - box.left, y: a.top + a.height / 2 - box.top }
    }
    return { x: width / 2, y: 35 }
  }

  const spawnStream = (scatter: boolean): Stream => {
    const target = anchorPoint()
    const pick = Math.random()
    let sx: number
    let sy: number
    if (pick < 0.4) { sx = rand(0, width); sy = height + 20 } // from the bottom edge
    else if (pick < 0.7) { sx = -20; sy = rand(0, height) } // from the left edge
    else { sx = width + 20; sy = rand(0, height) } // from the right edge
    return {
      sx, sy,
      cx: (sx + target.x) / 2 + rand(-0.25, 0.25) * width,
      cy: (sy + target.y) / 2 + rand(-0.15, 0.15) * height,
      progress: scatter ? Math.random() : 0,
      speed: rand(0.0012, 0.0032),
      tail: rand(0.08, 0.2),
      strength: rand(0.18, 0.46),
      width: Math.random() < 0.15 ? 1.4 : 0.8,
      accent: Math.random() < 0.12,
    }
  }

  const resize = () => {
    const box = section.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    width = box.width
    height = box.height
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    motes = Array.from({ length: o.dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      depth: Math.random(),
      phase: Math.random() * Math.PI * 2,
    }))
    streams = Array.from({ length: o.streamCount }, () => spawnStream(true))
  }

  const draw = (now: number) => {
    const seconds = still ? 0 : now / 1000
    const step = lastTime ? Math.min(3, (now - lastTime) / (1000 / 60)) : 1 // frame-rate independent
    lastTime = now
    const { x: ax, y: ay } = anchorPoint()

    ctx.clearRect(0, 0, width, height)

    // Dust: nearer motes are brighter and bigger, and each one twinkles on its own beat.
    for (const m of motes) {
      const glow = 0.25 + 0.55 * m.depth * (0.6 + 0.4 * Math.sin(seconds * 1.5 + m.phase))
      const size = m.depth > 0.86 ? 2 : 1.2
      ctx.fillStyle = `rgba(${o.dust},${(glow * 0.5).toFixed(3)})`
      ctx.fillRect(m.x, m.y, size, size)
    }

    // Ring size comes from a fixed pixel range, not the screen's shape, so the
    // rings keep the same size and roundness on phones, tablets and desktops.
    const ringUnit = Math.min(Math.max(width * 0.16, 200), 250)
    // Orbits: lower halves of concentric ellipses hanging from the anchor.
    ctx.lineWidth = 1
    for (let k = 1; k <= o.orbitCount; k++) {
      ctx.strokeStyle = `rgba(${o.ink},${Math.max(0, 0.15 - k * 0.025).toFixed(3)})`
      ctx.beginPath()
      ctx.ellipse(ax, ay, ringUnit * k, ringUnit * RING_ROUNDNESS * k, 0, 0, Math.PI)
      ctx.stroke()
    }

    if (still) return

    // Streams: a short comet tail sliding along a curve into the anchor.
    for (let i = 0; i < streams.length; i++) {
      const s = streams[i]
      s.progress += s.speed * step
      if (s.progress >= 1) { streams[i] = spawnStream(false); continue }
      const at = (u: number) => {
        const v = 1 - u
        return [v * v * s.sx + 2 * v * u * s.cx + u * u * ax, v * v * s.sy + 2 * v * u * s.cy + u * u * ay]
      }
      const end = s.progress
      const start = Math.max(0, end - s.tail)
      const [x0, y0] = at(start)
      const [x1, y1] = at(end)
      const fade = Math.sin(Math.PI * end) * s.strength // fades in at the edge and out at the anchor
      const gradient = ctx.createLinearGradient(x0, y0, x1, y1)
      gradient.addColorStop(0, `rgba(${o.ink},0)`)
      gradient.addColorStop(1, `rgba(${s.accent ? o.accent : o.head},${(fade * 0.8).toFixed(3)})`)
      ctx.strokeStyle = gradient
      ctx.lineWidth = s.width
      ctx.beginPath()
      ctx.moveTo(x0, y0)
      for (let j = 1; j <= 6; j++) {
        const [x, y] = at(start + ((end - start) * j) / 6)
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
  }

  const loop = (now: number) => {
    frame = 0
    if (!visible || document.hidden) return
    draw(now)
    if (!still) frame = requestAnimationFrame(loop)
  }
  const start = () => { if (!frame) { lastTime = 0; frame = requestAnimationFrame(loop) } }
  const redraw = () => { if (still) draw(performance.now()); else start() }

  const onMotion = () => { still = motionQuery.matches; redraw() }
  const onVisibility = () => { if (!document.hidden) start() }

  const resizeObserver = new ResizeObserver(() => { resize(); redraw() })
  resizeObserver.observe(section)
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) start()
  })
  viewObserver.observe(section)
  document.addEventListener('visibilitychange', onVisibility)
  motionQuery.addEventListener('change', onMotion)

  resize()
  redraw()

  return () => {
    cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    viewObserver.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    motionQuery.removeEventListener('change', onMotion)
  }
}
