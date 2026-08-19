import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const items = [
  {
    id: 'idempotency',
    label: 'Idempotency Guard',
    description: 'Prevent duplicate event processing before it reaches the transaction flow.',
  },
  {
    id: 'preledger',
    label: 'Pre-Ledger Validation',
    description: 'Verify account state and balances before advancing the transaction.',
  },
  {
    id: 'async',
    label: 'Async Event Pipeline',
    description: 'Process events asynchronously while maintaining transaction order.',
  },
  {
    id: 'orchestration',
    label: 'State Orchestration',
    description: 'Coordinate external systems, retries, and recovery paths.',
  },
]

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.cap-heading', '.cap-sub', '.cap-card'], { opacity: 1, y: 0 })
        return
      }

      gsap.set(['.cap-heading', '.cap-sub'], { opacity: 0, y: 30 })
      gsap.set('.cap-card', { opacity: 0, y: 24 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      })

      tl.to('.cap-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.cap-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to(
          '.cap-card',
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.3'
        )
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="why" className="section-divider py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="cap-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            Capabilities
          </p>
          <h2 className="cap-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            Designed around reliability.
          </h2>
          <p className="cap-sub text-base lg:text-lg text-white/50 leading-relaxed">
            Capabilities represented by the current prototype concept.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div key={item.id} className="cap-card group cursor-default">
              <div className="h-full border border-white/[0.08] rounded-xl p-6 bg-[#0f0f0f] hover:border-[#00F0FF]/20 transition-colors duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1.5 h-6 rounded-full bg-[#00F0FF]/30 group-hover:bg-[#00F0FF]/60 transition-colors duration-300" />
                  <span className="font-mono text-[10px] tracking-[2px] text-white/30 uppercase">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">{item.label}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}