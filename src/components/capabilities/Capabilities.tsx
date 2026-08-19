import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const items = [
  {
    id: 'coordinate',
    label: 'Coordinate',
    description: 'Bring transaction events into a controlled flow.',
  },
  {
    id: 'validate',
    label: 'Validate',
    description: 'Evaluate incoming events before advancing transaction state.',
  },
  {
    id: 'protect',
    label: 'Protect',
    description: 'Identify repeated events before they create inconsistent processing.',
  },
  {
    id: 'trace',
    label: 'Trace',
    description: 'Make the transaction lifecycle easier to follow.',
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
        .to('.cap-card', {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        }, '-=0.3')
    }, sectionRef)

    // Hover animations for cards
    const cards = document.querySelectorAll('.cap-card')
    const enterHandlers: EventListener[] = []
    const leaveHandlers: EventListener[] = []

    cards.forEach((card) => {
      const onEnter = () => {
        if (reduced) return
        gsap.to(card, { y: -3, duration: 0.3, ease: 'power2.out' })
      }
      const onLeave = () => {
        if (reduced) return
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' })
      }
      card.addEventListener('mouseenter', onEnter)
      card.addEventListener('mouseleave', onLeave)
      enterHandlers.push(onEnter)
      leaveHandlers.push(onLeave)
    })

    return () => {
      ctx.revert()
      cards.forEach((card, i) => {
        card.removeEventListener('mouseenter', enterHandlers[i])
        card.removeEventListener('mouseleave', leaveHandlers[i])
      })
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="why" className="section-divider py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="cap-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            Capabilities
          </p>
          <h2 className="cap-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            Designed around reliability.
          </h2>
          <p className="cap-sub text-base lg:text-lg text-white/50 leading-relaxed">
            Four capabilities represented by the current prototype concept. Not production claims.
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
                <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                  {item.label}
                </h3>
                <p className="text-sm text-white/45 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}