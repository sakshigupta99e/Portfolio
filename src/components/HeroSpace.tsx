import { useEffect, useRef } from 'react'
import { createHeroSpace, type HeroSpaceOptions } from './heroSpace'
import './heroSpace.css'

// Drop inside the hero <section> (which needs position: relative; overflow: hidden).
// By default the orbits and streams converge on the nav status pill.
export default function HeroSpace({
  anchorSelector = '.status-pill',
  ...options
}: Omit<HeroSpaceOptions, 'anchor'> & { anchorSelector?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const section = canvas?.parentElement
    if (!canvas || !section) return
    return createHeroSpace(canvas, section, {
      ...options,
      anchor: () => section.querySelector<HTMLElement>(anchorSelector),
    })
    // Options are read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anchorSelector])

  return <canvas ref={ref} className="hero-space" aria-hidden="true" />
}
