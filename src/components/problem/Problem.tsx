import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const normalFlow = [
  { id: 'initiated', label: 'INITIATED', color: 'rgba(255,255,255,0.7)' },
  { id: 'processing', label: 'PROCESSING', color: 'rgba(255,255,255,0.7)' },
  { id: 'event-received', label: 'EVENT RECEIVED', color: 'rgba(255,255,255,0.7)' },
  { id: 'state-updated', label: 'STATE UPDATED', color: '#00F0FF' },
]

const duplicateEvents = [
  { label: 'EVENT #1042', delay: 0 },
  { label: 'EVENT #1042', delay: 0.3 },
  { label: 'EVENT #1042', delay: 0.6 },
]

const consequences = [
  'Unclear transaction state',
  'Duplicate processing risk',
  'Difficult lifecycle tracing',
]

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.prob-heading', '.prob-sub', '.flow-step', '.dup-event', '.consequence-item', '.disruption-label'], { opacity: 1, y: 0, x: 0 })
        return
      }

      gsap.set(['.prob-heading', '.prob-sub'], { opacity: 0, y: 30 })
      gsap.set('.flow-step', { opacity: 0, y: 20 })
      gsap.set('.dup-event', { opacity: 0, x: -10 })
      gsap.set('.consequence-item', { opacity: 0, x: -16 })
      gsap.set('.disruption-label', { opacity: 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      tl.to('.prob-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.prob-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to('.flow-step', {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out',
        }, '-=0.2')
        .to('.dup-event', {
          opacity: 1, x: 0, duration: 0.4, stagger: 0.2, ease: 'power2.out',
        }, '+=0.2')
        .to('.disruption-label', { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.1')
        .to('.dup-event', {
          x: gsap.utils.wrap([-3, 3, -2]),
          duration: 0.08,
          repeat: 4,
          yoyo: true,
          ease: 'none',
          stagger: 0.05,
        }, '-=0.2')
        .to('.consequence-item', {
          opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out',
        }, '+=0.1')
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="problem" className="section-divider py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl mb-20">
          <p className="prob-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            The Problem
          </p>
          <h2 className="prob-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            Transactions don't always move in a straight line.
          </h2>
          <p className="prob-sub text-base lg:text-lg text-white/50 leading-relaxed">
            Modern transaction workflows depend on asynchronous events. Events can be delayed,
            repeated, or arrive in unexpected sequences. The result is a harder-to-follow
            transaction lifecycle.
          </p>
        </div>

        {/* Main visual */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Normal flow */}
          <div>
            <p className="font-mono text-[10px] tracking-[3px] text-white/30 uppercase mb-8">
              Expected Flow
            </p>
            <div className="flex flex-col gap-0">
              {normalFlow.map((step, i) => (
                <div key={step.id} className="flow-step flex flex-col items-start">
                  <div
                    className="px-5 py-3 border rounded-lg text-sm font-mono tracking-wider w-full max-w-[280px]"
                    style={{
                      borderColor: step.color === '#00F0FF' ? 'rgba(0,240,255,0.4)' : 'rgba(255,255,255,0.1)',
                      color: step.color,
                      background: step.color === '#00F0FF' ? 'rgba(0,240,255,0.05)' : 'transparent',
                    }}
                  >
                    {step.label}
                  </div>
                  {i < normalFlow.length - 1 && (
                    <div className="w-px h-6 bg-white/10 ml-6 my-1" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Disruption */}
          <div>
            <p className="font-mono text-[10px] tracking-[3px] text-white/30 uppercase mb-8">
              Reality
            </p>

            <div className="flex flex-col gap-3 mb-6">
              {duplicateEvents.map((ev, i) => (
                <div key={i} className="dup-event flex items-center gap-3">
                  <div
                    className="px-5 py-3 border rounded-lg text-sm font-mono tracking-wider flex-1 max-w-[280px]"
                    style={{
                      borderColor: i === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,80,80,0.35)',
                      color: i === 0 ? 'rgba(255,255,255,0.7)' : 'rgba(255,120,120,0.8)',
                      background: i === 0 ? 'transparent' : 'rgba(255,80,80,0.04)',
                    }}
                  >
                    {ev.label}
                  </div>
                  {i > 0 && (
                    <span className="disruption-label text-[10px] font-mono tracking-widest text-red-400/60 uppercase">
                      duplicate
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.06] pt-6 mt-8">
              <p className="font-mono text-[10px] tracking-[3px] text-white/30 uppercase mb-5">
                Without reliable coordination
              </p>
              <div className="flex flex-col gap-3">
                {consequences.map((c, i) => (
                  <div key={i} className="consequence-item flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-red-400/50 flex-shrink-0" />
                    <span className="text-sm text-white/50">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}