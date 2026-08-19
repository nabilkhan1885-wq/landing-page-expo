import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/gsap'
import TransactionFlow from './TransactionFlow'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()
    const targets = ['.hero-label', '.hero-headline', '.hero-text', '.hero-ctas', '.hero-visual']

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(targets, { opacity: 1, y: 0 })
        return
      }

      gsap.set(targets, { opacity: 0, y: 30 })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 })
      tl.to('.hero-label', { opacity: 1, y: 0, duration: 0.8 })
        .to('.hero-headline', { opacity: 1, y: 0, duration: 1.0 }, '-=0.4')
        .to('.hero-text', { opacity: 1, y: 0, duration: 0.9 }, '-=0.6')
        .to('.hero-ctas', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .to('.hero-visual', { opacity: 1, y: 0, duration: 1.0 }, '-=0.8')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,240,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.025) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '800px',
          height: '600px',
          background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col gap-6 lg:gap-8">
            <div className="hero-label inline-flex w-fit items-center gap-2 px-4 py-1.5 rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
              <span className="text-[#00F0FF] text-xs font-mono tracking-[2px] uppercase">
                Early-Stage Prototype
              </span>
            </div>

            <h1 className="hero-headline text-4xl sm:text-5xl lg:text-[58px] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              Reliable transaction<br />
              <span className="text-gradient-cyan">orchestration.</span>
            </h1>

            <p className="hero-text text-base lg:text-lg text-white/55 leading-relaxed max-w-[500px]">
              Protect the transaction flow from duplicate events, validate state before ledger changes,
              and coordinate the path to final state.
            </p>

            <div className="hero-ctas flex flex-wrap gap-4 pt-2">
              <a
                href="#flow"
                className="px-8 py-3.5 bg-white text-[#0A0A0A] rounded-lg font-medium text-sm hover:bg-[#00F0FF] transition-all duration-200 active:scale-[0.98]"
              >
                See How It Works
              </a>
              <a
                href="#prototype"
                className="px-8 py-3.5 border border-white/20 text-white rounded-lg font-medium text-sm hover:border-[#00F0FF]/50 hover:text-[#00F0FF] transition-all duration-200"
              >
                Run Prototype
              </a>
            </div>
          </div>

          <div className="hero-visual flex justify-center lg:justify-end">
            <div className="w-full max-w-sm p-6 lg:p-8 border border-white/[0.06] rounded-2xl bg-[#0f0f0f]">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono text-white/30 tracking-widest uppercase">
                  Flow Monitor
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                  <span className="text-[10px] font-mono text-[#00F0FF]/60 tracking-wider">ACTIVE</span>
                </div>
              </div>
              <TransactionFlow />
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3">
          <span className="text-[10px] font-mono tracking-[3px] text-white/25 uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </div>
    </section>
  )
}