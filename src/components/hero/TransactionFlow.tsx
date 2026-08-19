import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/gsap'

export default function TransactionFlow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const p1Ref = useRef<SVGCircleElement>(null)
  const p2Ref = useRef<SVGCircleElement>(null)
  const p3Ref = useRef<SVGCircleElement>(null)

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.to('.flow-node', {
        opacity: 0.8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.5 },
      })

      const animateParticle = (el: SVGCircleElement, delay: number) => {
        gsap.fromTo(
          el,
          { attr: { cx: 20 } },
          { attr: { cx: 610 }, duration: 4, repeat: -1, ease: 'none', delay }
        )
      }

      if (p1Ref.current) animateParticle(p1Ref.current, 0)
      if (p2Ref.current) animateParticle(p2Ref.current, 1.4)
      if (p3Ref.current) animateParticle(p3Ref.current, 2.8)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const nodes = [
    { label: 'Transaction', x: 20, accent: false },
    { label: 'Orchestration', x: 195, accent: false },
    { label: 'Event', x: 370, accent: false },
    { label: 'Verified State', x: 510, accent: true },
  ]

  return (
    <div ref={containerRef} className="w-full max-w-[640px] select-none">
      <svg viewBox="0 0 630 120" width="100%" height="auto" className="overflow-visible" aria-hidden="true">
        {[[140, 195], [315, 370], [490, 510]].map(([x1, x2], i) => (
          <line key={i} x1={x1} y1={60} x2={x2} y2={60} stroke="#00F0FF" strokeWidth="1.5" strokeOpacity="0.15" />
        ))}

        {nodes.map((node) => (
          <g key={node.label} className="flow-node">
            <rect x={node.x} y={35} width={120} height={50} rx={8} fill="#141414"
              stroke={node.accent ? '#00F0FF' : 'rgba(255,255,255,0.1)'}
              strokeWidth={node.accent ? 1.5 : 1}
            />
            <text x={node.x + 60} y={65} textAnchor="middle"
              fill={node.accent ? '#00F0FF' : '#cccccc'}
              fontSize={12} fontFamily="Inter, sans-serif"
              fontWeight={node.accent ? 600 : 400}
            >
              {node.label}
            </text>
          </g>
        ))}

        <circle ref={p1Ref} cx={20} cy={60} r={3.5} fill="#00F0FF" className="particle-glow" />
        <circle ref={p2Ref} cx={20} cy={60} r={3} fill="#00F0FF" opacity={0.7} className="particle-glow" />
        <circle ref={p3Ref} cx={20} cy={60} r={2.5} fill="#00F0FF" opacity={0.5} className="particle-glow" />
      </svg>

      <p className="text-center font-mono text-[10px] tracking-[3px] text-[#00F0FF]/40 mt-4 uppercase">
        Asynchronous State Coordination
      </p>
    </div>
  )
}