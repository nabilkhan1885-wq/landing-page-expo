import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/gsap'

const stages = [
  { id: 'ingest', label: 'INGEST', desc: 'Request received' },
  { id: 'protect', label: 'PROTECT', desc: 'Idempotency check' },
  { id: 'validate', label: 'VALIDATE', desc: 'Pre-ledger check' },
  { id: 'orchestrate', label: 'ORCHESTRATE', desc: 'Process + recover' },
]

export default function TransactionFlow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const particleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      // Subtle stage pulse
      gsap.to('.stage-box', {
        borderColor: 'rgba(0,240,255,0.3)',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.6 },
      })

      // Particle animation down the flow
      const animateParticle = () => {
        if (!particleRef.current) return
        gsap.fromTo(
          particleRef.current,
          { top: '0%', opacity: 0 },
          {
            top: '100%',
            opacity: 1,
            duration: 3,
            ease: 'power1.inOut',
            onComplete: () => {
              gsap.set(particleRef.current, { opacity: 0 })
              setTimeout(animateParticle, 1500)
            },
          }
        )
      }

      setTimeout(animateParticle, 800)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="w-full max-w-xs mx-auto select-none relative">
      {/* Vertical flow */}
      <div className="flex flex-col gap-0 relative">
        {stages.map((stage, i) => (
          <div key={stage.id} className="flex flex-col items-center">
            <div className="stage-box w-full border border-white/10 rounded-lg px-4 py-4 bg-[#0f0f0f] transition-all duration-500">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] tracking-[2px] text-white/30 uppercase">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-semibold text-white tracking-tight">
                  {stage.label}
                </span>
              </div>
              <p className="text-[11px] text-white/40 text-right">{stage.desc}</p>
            </div>
            {i < stages.length - 1 && (
              <div className="relative w-px h-8 bg-white/10 my-1">
                {i === 0 && (
                  <div
                    ref={particleRef}
                    className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#00F0FF] particle-glow"
                    style={{ top: '0%' }}
                  />
                )}
              </div>
            )}
          </div>
        ))}

        {/* Final state */}
        <div className="mt-1">
          <div className="w-full border border-[#00F0FF]/30 rounded-lg px-4 py-4 bg-[#00F0FF]/5 text-center">
            <span className="text-sm font-semibold text-[#00F0FF] tracking-tight">
              FINAL STATE
            </span>
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[9px] tracking-[3px] text-[#00F0FF]/40 mt-4 uppercase">
        Transaction Journey
      </p>
    </div>
  )
}