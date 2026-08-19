import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const capabilities = [
  { id: 'coordinate', label: 'Coordinate', angle: -90 },
  { id: 'validate', label: 'Validate', angle: 0 },
  { id: 'protect', label: 'Protect', angle: 90 },
  { id: 'track', label: 'Track', angle: 180 },
]

export default function Concept() {
  const sectionRef = useRef<HTMLElement>(null)
  const particleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.concept-heading', '.concept-sub', '.concept-input', '.concept-bridge', '.cap-node', '.concept-output', '.concept-desc'], { opacity: 1, y: 0 })
        return
      }

      gsap.set(['.concept-heading', '.concept-sub'], { opacity: 0, y: 30 })
      gsap.set('.concept-input', { opacity: 0, y: -20 })
      gsap.set('.concept-bridge', { opacity: 0, scale: 0.95 })
      gsap.set('.cap-node', { opacity: 0, scale: 0.8 })
      gsap.set('.concept-output', { opacity: 0, y: 20 })
      gsap.set('.concept-desc', { opacity: 0, y: 20 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      })

      tl.to('.concept-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.concept-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to('.concept-input', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .to('.concept-bridge', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.2)' }, '-=0.2')
        .to('.cap-node', {
          opacity: 1, scale: 1, duration: 0.4, stagger: 0.12, ease: 'back.out(1.4)',
        }, '-=0.3')
        .to('.concept-output', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.1')
        .to('.concept-desc', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')

      // Repeating particle animation
      const runParticle = () => {
        if (!particleRef.current) return
        gsap.fromTo(particleRef.current,
          { opacity: 0, top: '0%' },
          {
            opacity: 1, top: '100%', duration: 2.5, ease: 'power1.inOut',
            onComplete: () => {
              setTimeout(runParticle, 800)
            }
          }
        )
      }

      setTimeout(runParticle, 1500)

      // Subtle capability node pulse
      gsap.to('.cap-node-inner', {
        borderColor: 'rgba(0,240,255,0.5)',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.4 },
        delay: 2,
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="concept" className="section-divider py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl mb-20">
          <p className="concept-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            How FlowBridge Works
          </p>
          <h2 className="concept-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            One layer between events and certainty.
          </h2>
          <p className="concept-sub text-base lg:text-lg text-white/50 leading-relaxed">
            An orchestration layer designed to sit between raw transaction events and your final state — coordinating, validating, and protecting the flow.
          </p>
        </div>

        {/* Architecture Visualization */}
        <div className="flex flex-col items-center gap-0 max-w-sm mx-auto mb-20">
          {/* INPUT */}
          <div className="concept-input w-full p-5 border border-white/10 rounded-xl bg-[#0f0f0f] text-center">
            <p className="font-mono text-[10px] tracking-[3px] text-white/30 uppercase mb-1">Input</p>
            <p className="text-white font-medium text-sm">Transaction Event</p>
          </div>

          {/* Connector with particle */}
          <div className="relative w-px h-14 bg-white/10 my-1 overflow-visible">
            <div
              ref={particleRef}
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#00F0FF] particle-glow"
              style={{ top: '0%' }}
            />
          </div>

          {/* FlowBridge box */}
          <div className="concept-bridge w-full border border-[#00F0FF]/20 rounded-xl bg-[#0f0f0f] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#00F0FF]/10 text-center">
              <p className="font-mono text-[10px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-1">FlowBridge</p>
              <p className="text-white font-medium text-sm">Orchestration Layer</p>
            </div>

            <div className="grid grid-cols-2 gap-px bg-[#00F0FF]/5 p-4 gap-3">
              {capabilities.map((cap) => (
                <div key={cap.id} className="cap-node">
                  <div className="cap-node-inner border border-white/10 rounded-lg px-3 py-3 text-center transition-all duration-300">
                    <p className="text-xs font-mono text-white/60 tracking-wider">{cap.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connector */}
          <div className="w-px h-14 bg-white/10 my-1" />

          {/* OUTPUT */}
          <div className="concept-output w-full p-5 border border-[#00F0FF]/30 rounded-xl bg-[#00F0FF]/5 text-center">
            <p className="font-mono text-[10px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-1">Output</p>
            <p className="text-[#00F0FF] font-semibold text-sm">Consistent Transaction State</p>
          </div>
        </div>

        {/* Description */}
        <p className="concept-desc max-w-xl mx-auto text-center text-base text-white/45 leading-relaxed">
          FlowBridge is designed to coordinate transaction events, protect against repeated
          processing, and make transaction state easier to understand.
        </p>
      </div>
    </section>
  )
}