import { useEffect, useRef } from 'react'
import { createBuilderCrab, type BuilderCrabOptions } from './builderCrab'
import './builderCrab.css'

// The pixel crab that works on top of the "Humans" selection box.
// Put it where the dashed "character" placeholder is now: inside .select-box.
export default function BuilderCrab(props: BuilderCrabOptions) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!ref.current) return
    return createBuilderCrab(ref.current, props)
    // Options are read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <span ref={ref} className="builder-crab" aria-hidden="true" />
}
