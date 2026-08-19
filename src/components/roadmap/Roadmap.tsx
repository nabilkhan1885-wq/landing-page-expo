import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const stages = [
  {
    number: '01',
    label: 'Prototype',
    description: 'Validate the core concept.',
    active: true,
  },
  {
    number: '02',
    label: 'Validation',
    description: 'Test the problem with real users and payment workflows.',
    active: false,
  },
  {
    number: '03',
    label: 'Evolution',
    description: 'Refine the product around evidence.',
    active: false,
  },
]

export default function Roadmap() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.road-heading', '.road-sub', '.road-node', '.road-text', '.road-line-fill'], { opacity: 1, y: 0, scaleX: 1 })
        return
      }

      gsap.set(['.road-heading', '.road-sub'], { opacity: 0, y: 30 })
      gsap.set('.road-node', { opacity: 0, scale: 0 })
      gsap.set('.road-text', { opacity: 0, y: 16 })
      gsap.set('.road-line-fill', { scaleX: 0, transformOrigin: 'left center' })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      })

      tl.to('.road-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.road-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to('.road-line-fill', { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, '-=0.2')
        .to('.road-node', {
          opacity: 1, scale: 1, duration: 0.4, stagger: 0.2, ease: 'back.out(1.6)',
        }, '-=0.8')
        .to('.road-text', {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out',
        }, '-=0.5')
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="stage" className="section-divider py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-20">
          <p className="road-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            Current Stage
          </p>
          <h2 className="road-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            Built to be tested, not assumed.
          </h2>
          <p className="road-sub text-base lg:text-lg text-white/50 leading-relaxed">
            FlowBridge is currently an early-stage prototype. The next step is validating
            the problem, refining the orchestration model, and understanding where this
            approach can create practical value.
          </p>
        </div>

        {/* Roadmap */}
        <div className="relative">
          {/* Line */}
          <div className="absolute top-5 left-0 right-0 h-px bg-white/[0.07] hidden lg:block">
            <div className="road-line-fill absolute inset-0 bg-[#00F0FF]/30" />
          </div>

          <div className="grid lg:grid-cols-3 gap-10 lg:gap-8">
            {stages.map((stage) => (
              <div key={stage.number} className="flex flex-col items-start lg:items-center text-left lg:text-center">
                {/* Node */}
                <div className="road-node relative z-10 mb-6 lg:mb-8">
                  <div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                      stage.active
                        ? 'border-[#00F0FF] bg-[#00F0FF]/10'
                        : 'border-white/20 bg-[#0A0A0A]'
                    }`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        stage.active ? 'bg-[#00F0FF]' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  {stage.active && (
                    <div className="absolute -top-0.5 -left-0.5 w-11 h-11 rounded-full border border-[#00F0FF]/20 animate-ping" />
                  )}
                </div>

                <div className="road-text">
                  <p className="font-mono text-[10px] tracking-[3px] text-white/30 uppercase mb-2">
                    {stage.number}
                  </p>
                  <h3 className={`text-xl font-semibold mb-2 tracking-tight ${stage.active ? 'text-white' : 'text-white/50'}`}>
                    {stage.label}
                  </h3>
                  <p className="text-sm text-white/35 leading-relaxed max-w-[200px] lg:mx-auto">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}