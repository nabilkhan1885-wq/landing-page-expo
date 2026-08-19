import Navbar from './components/layout/Navbar'
import Hero from './components/hero/Hero'
import Problem from './components/problem/Problem'
import Concept from './components/concept/Concept'
import Simulation from './components/simulation/Simulation'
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
      <Concept />
      <Simulation />
      <Capabilities />
      <Roadmap />
      <CTA />
      <Footer />
    </div>
  )
}