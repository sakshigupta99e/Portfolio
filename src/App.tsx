import Hero from './components/Hero'
import CaseFiles from './components/CaseFiles'
import Path from './components/Path'
import Beliefs from './components/Beliefs'
import Proof from './components/Proof'
import InventoryCaseStudy from './components/InventoryCaseStudy'

export default function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/case-study/inventory') return <InventoryCaseStudy />

  return (
    <main>
      <Hero />
      <CaseFiles />
      <Path />
      <Beliefs />
      <Proof />
    </main>
  )
}
