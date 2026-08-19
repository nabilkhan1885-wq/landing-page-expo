import { useState, useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

type Outcome = 'success' | 'retry' | 'rollback'

const outcomes = [
  {
    id: 'success' as Outcome,
    label: 'SUCCESS',
    description: 'Transaction proceeds to final state.',
    color: '#00F0FF',
  },
  {
    id: 'retry' as Outcome,
    label: 'RETRY',
    description: 'Transient failure → retry path.',
    color: '#FFA500',
  },
  {
    id: 'rollback' as Outcome,
    label: 'ROLLBACK',
    description: 'Explicit failure → compensating action.',
    color: '#FF5555',
  },
]

export default function FailureHandling() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState<Outcome>('success')

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.failure-heading', '.failure-sub', '.failure-option', '.failure-visual'], {
          opacity: 1,
          y: 0,
        })
        return
      }

      gsap.set(['.failure-heading', '.failure-sub'], { opacity: 0, y: 30 })
      gsap.set('.failure-option', { opacity: 0, y: 20 })
      gsap.set('.failure-visual', { opacity: 0, scale: 0.96 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      })

      tl.to('.failure-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.failure-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to(
          '.failure-option',
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .to('.failure-visual', { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.4')
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} className="section-divider py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="failure-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            Failure Handling
          </p>
          <h2 className="failure-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            What happens when something fails?
          </h2>
          <p className="failure-sub text-base lg:text-lg text-white/50 leading-relaxed">
            FlowBridge is designed to handle different failure scenarios with appropriate paths.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Options */}
          <div className="flex flex-col gap-3">
            {outcomes.map((outcome) => (
              <button
                key={outcome.id}
                onClick={() => setSelected(outcome.id)}
                className={`failure-option text-left px-6 py-4 border rounded-lg transition-all duration-300 ${
                  selected === outcome.id
                    ? 'border-[#00F0FF]/40 bg-[#00F0FF]/5'
                    : 'border-white/[0.08] bg-[#0f0f0f] hover:border-white/15'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300`}
                    style={{
                      backgroundColor: selected === outcome.id ? outcome.color : 'rgba(255,255,255,0.2)',
                    }}
                  />
                  <span className="font-semibold text-white tracking-tight">{outcome.label}</span>
                </div>
                <p className="text-sm text-white/45 leading-relaxed pl-5">{outcome.description}</p>
              </button>
            ))}
          </div>

          {/* Right — Visual */}
          <div className="failure-visual">
            <div className="border border-white/[0.06] rounded-xl p-8 bg-[#0f0f0f] h-full flex flex-col items-center justify-center gap-6">
              <div className="flex flex-col items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-500`}
                  style={{
                    borderColor: outcomes.find((o) => o.id === selected)?.color,
                    backgroundColor: `${outcomes.find((o) => o.id === selected)?.color}15`,
                  }}
                >
                  {selected === 'success' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: outcomes[0].color }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {selected === 'retry' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: outcomes[1].color }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  )}
                  {selected === 'rollback' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: outcomes[2].color }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>

                <div className="text-center">
                  <p
                    className="text-lg font-semibold tracking-tight mb-2 transition-colors duration-500"
                    style={{ color: outcomes.find((o) => o.id === selected)?.color }}
                  >
                    {outcomes.find((o) => o.id === selected)?.label}
                  </p>
                  <p className="text-sm text-white/40 max-w-xs">
                    {outcomes.find((o) => o.id === selected)?.description}
                  </p>
                </div>
              </div>

              <div className="w-full pt-4 border-t border-white/[0.05]">
                <p className="text-[11px] font-mono text-white/25 text-center">
                  Designed path — not a guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}