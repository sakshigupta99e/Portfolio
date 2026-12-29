import Hero from './components/Hero'
import CaseFiles from './components/CaseFiles'
import Path from './components/Path'
import Beliefs from './components/Beliefs'
import Proof from './components/Proof'
import Contact from './components/Contact'
import InventoryCaseStudy from './components/InventoryCaseStudy'
import QuotientCaseStudy from './components/QuotientCaseStudy'

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/case-study/inventory') return <InventoryCaseStudy />
  if (path === '/case-study/quotient') return <QuotientCaseStudy />

  return (
    <main>
      <Hero />
      <CaseFiles />
      <Path />
      <Beliefs />
      <Proof />
      <Contact />
    </main>
  )
}
