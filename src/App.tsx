import { MotionConfig } from 'framer-motion'
import Hero from './components/Hero'
import CaseFiles from './components/CaseFiles'
import Path from './components/Path'
import Beliefs from './components/Beliefs'
import Proof from './components/Proof'

export default function App() {
  return (
    // reducedMotion="user": entrance animations fade without movement when the visitor asks for less motion
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
        <CaseFiles />
        <Path />
        <Beliefs />
        <Proof />
      </main>
    </MotionConfig>
  )
}
