import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const stages = [
  {
    number: '01',
    label: 'INGEST',
    description: 'Receive and validate the transaction request.',
    color: 'rgba(255,255,255,0.1)',
  },
  {
    number: '02',
    label: 'PROTECT',
    description: 'Check idempotency and prevent duplicate processing.',
    color: 'rgba(0,240,255,0.15)',
  },
  {
    number: '03',
    label: 'VALIDATE',
    description: 'Perform pre-ledger checks before advancing the transaction.',
    color: 'rgba(0,240,255,0.15)',
    highlight: true,
  },
  {
    number: '04',
    label: 'ORCHESTRATE',
    description: 'Coordinate external processing, retries and final transaction state.',
    color: 'rgba(255,255,255,0.1)',
  },
]

export default function Concept() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.concept-heading', '.concept-sub', '.concept-stage', '.concept-promo'], {
          opacity: 1,
          y: 0,
        })
        return
      }

      gsap.set(['.concept-heading', '.concept-sub'], { opacity: 0, y: 30 })
      gsap.set('.concept-stage', { opacity: 0, y: 24 })
      gsap.set('.concept-promo', { opacity: 0, scale: 0.96 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      })

      tl.to('.concept-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.concept-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to('.concept-stage', {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
        }, '-=0.3')
        .to('.concept-promo', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)' }, '-=0.4')
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="flow" className="section-divider py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="concept-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            How FlowBridge Works
          </p>
          <h2 className="concept-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            Four stages between request and certainty.
          </h2>
          <p className="concept-sub text-base lg:text-lg text-white/50 leading-relaxed">
            FlowBridge coordinates every transaction through a controlled flow — ingesting events,
            protecting against duplicates, validating state, and orchestrating the final outcome.
          </p>
        </div>

        {/* Four stages */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stages.map((stage) => (
            <div key={stage.number} className="concept-stage">
              <div
                className={`h-full border rounded-xl p-6 transition-all duration-300 ${
                  stage.highlight
                    ? 'border-[#00F0FF]/30 bg-[#00F0FF]/5'
                    : 'border-white/[0.08] bg-[#0f0f0f] hover:border-white/15'
                }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className={`w-1.5 h-6 rounded-full ${
                      stage.highlight ? 'bg-[#00F0FF]' : 'bg-white/20'
                    }`}
                  />
                  <span className="font-mono text-[10px] tracking-[2px] text-white/30 uppercase">
                    {stage.number}
                  </span>
                </div>
                <h3
                  className={`text-xl font-semibold mb-3 tracking-tight ${
                    stage.highlight ? 'text-[#00F0FF]' : 'text-white'
                  }`}
                >
                  {stage.label}
                </h3>
                <p className="text-sm text-white/45 leading-relaxed">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pre-Ledger Check Callout */}
        <div className="concept-promo max-w-2xl mx-auto">
          <div className="border border-[#00F0FF]/20 rounded-xl p-8 bg-[#00F0FF]/[0.02] text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 mb-4">
              <svg
                className="w-6 h-6 text-[#00F0FF]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">
              Before the ledger changes.
            </h3>
            <p className="text-base text-white/50 leading-relaxed max-w-md mx-auto">
              FlowBridge validates transaction state before committing the next stage of the workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}