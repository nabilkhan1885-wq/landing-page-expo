import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const linesRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.cta-label', '.cta-heading', '.cta-sub', '.cta-buttons', '.cta-note', '.cta-wordmark'], { opacity: 1, y: 0 })
        return
      }

      gsap.set(['.cta-label', '.cta-heading', '.cta-sub', '.cta-buttons', '.cta-note', '.cta-wordmark'], { opacity: 0, y: 30 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      })

      tl.to('.cta-wordmark', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
        .to('.cta-label', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        .to('.cta-heading', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
        .to('.cta-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .to('.cta-buttons', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to('.cta-note', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')

      // Subtle flow lines animation
      if (!reduced && linesRef.current) {
        gsap.to('.cta-flow-line', {
          strokeDashoffset: -200,
          duration: 8,
          repeat: -1,
          ease: 'none',
          stagger: { each: 1.5 },
        })
      }
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="section-divider py-32 lg:py-48 relative overflow-hidden">
      {/* Background flow lines */}
      <svg
        ref={linesRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1="0%"
            y1={`${20 + i * 20}%`}
            x2="100%"
            y2={`${20 + i * 20}%`}
            stroke="#00F0FF"
            strokeWidth="1"
            strokeOpacity="0.04"
            strokeDasharray="40 80"
            strokeDashoffset="0"
            className="cta-flow-line"
          />
        ))}
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
        {/* Large wordmark */}
        <div className="cta-wordmark mb-16">
          <p className="text-[80px] lg:text-[120px] font-bold tracking-[-0.04em] text-white/[0.04] leading-none select-none">
            FlowBridge
          </p>
        </div>

        <div className="cta-label inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00F0FF]/15 bg-[#00F0FF]/5 mb-8">
          <span className="font-mono text-[10px] tracking-[3px] text-[#00F0FF]/60 uppercase">Early-Stage Prototype</span>
        </div>

        <h2 className="cta-heading text-4xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white mb-6">
          Let's talk about<br />the problem.
        </h2>

        <p className="cta-sub text-base lg:text-lg text-white/50 leading-relaxed max-w-lg mx-auto mb-12">
          We're exploring how transaction orchestration can become more reliable, traceable,
          and easier to reason about.
        </p>

        <div className="cta-buttons flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="mailto:nabilkhan.tech@gmail.com"
            className="px-10 py-4 bg-white text-[#0A0A0A] rounded-lg font-medium text-sm hover:bg-[#00F0FF] transition-all duration-200 active:scale-[0.98]"
          >
            Talk to the Team
          </a>
          <a
            href="#flow"
            className="px-10 py-4 border border-white/20 text-white rounded-lg font-medium text-sm hover:border-[#00F0FF]/50 hover:text-[#00F0FF] transition-all duration-200"
          >
            Run the Prototype
          </a>
        </div>

        <p className="cta-note text-xs font-mono text-white/20 leading-relaxed max-w-md mx-auto">
          FlowBridge is an early-stage prototype. The current experience demonstrates the
          concept rather than a production financial system.
        </p>
      </div>
    </section>
  )
}