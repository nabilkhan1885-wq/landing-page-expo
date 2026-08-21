import Navbar from './components/layout/Navbar'
import Hero from './components/hero/Hero'
import Problem from './components/problem/Problem'
import Evidence from './components/evidence/Evidence'
import Concept from './components/concept/Concept'
import Simulation from './components/simulation/Simulation'
import FailureHandling from './components/failure/FailureHandling'
import Capabilities from './components/capabilities/Capabilities'
import Roadmap from './components/roadmap/Roadmap'
import CTA from './components/cta/CTA'
import Footer from './components/footer/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <Problem />
      <Evidence />
      <Concept />
      <Simulation />
      <FailureHandling />
      <Capabilities />
      <Roadmap />
      <CTA />
      <Footer />
    </div>
  )
}