import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap'

const getSourceUrl = (source: string) => {
  const urls: Record<string, string> = {
    'razorpay.com': 'https://razorpay.com',
    'docs.stripe.com': 'https://docs.stripe.com',
    'docs.adyen.com': 'https://docs.adyen.com',
  }
  return urls[source] || `https://${source}`
}

const evidenceData = [
  {
    id: 'razorpay',
    provider: 'RAZORPAY',
    badge: 'OFFICIAL DOCUMENTATION',
    points: [
      'Duplicate webhook events can occur.',
      'Razorpay uses at-least-once delivery semantics.',
      'Failed webhook deliveries are retried.',
      'Exponential backoff is used for webhook retries.',
      'Webhook events may not always arrive in order.',
    ],
    primaryLink: 'https://razorpay.com/docs/webhooks/best-practices/',
    secondaryLink: 'https://razorpay.com/docs/webhooks/validate-test/',
    source: 'razorpay.com',
  },
  {
    id: 'stripe',
    provider: 'STRIPE',
    badge: 'OFFICIAL DOCUMENTATION',
    points: [
      'Idempotency supports safe request retries.',
      'Connection errors can require a request to be repeated.',
      'The same idempotency key prevents the same operation from being performed twice.',
      'Idempotency is specifically designed to avoid duplicate operations during retries.',
    ],
    primaryLink: 'https://docs.stripe.com/api/idempotent_requests',
    secondaryLink: null,
    source: 'docs.stripe.com',
  },
  {
    id: 'adyen',
    provider: 'ADYEN',
    badge: 'OFFICIAL DOCUMENTATION',
    points: [
      'Payment requests can be safely retried after timeout using the same idempotency key.',
      'Idempotency prevents unwanted duplication caused by failures and retries.',
      'Exponential backoff is recommended for retries.',
      'Duplicate requests can be detected using idempotency keys.',
    ],
    primaryLink: 'https://docs.adyen.com/development-resources/api-idempotency',
    secondaryLink: null,
    source: 'docs.adyen.com',
  },
]

export default function Evidence() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const reduced = prefersReducedMotion()

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(['.ev-heading', '.ev-sub', '.ev-card'], { opacity: 1, y: 0 })
        return
      }

      gsap.set(['.ev-heading', '.ev-sub'], { opacity: 0, y: 30 })
      gsap.set('.ev-card', { opacity: 0, y: 20 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      })

      tl.to('.ev-heading', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.ev-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .to('.ev-card', {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
        }, '-=0.3')
    }, sectionRef)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="evidence" className="section-divider py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-20">
          <p className="ev-heading font-mono text-[11px] tracking-[3px] text-[#00F0FF]/60 uppercase mb-5">
            REAL-WORLD EVIDENCE
          </p>
          <h2 className="ev-heading text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            The reliability challenges FlowBridge addresses are documented by major payment platforms.
          </h2>
          <p className="ev-sub text-base lg:text-lg text-white/50 leading-relaxed">
            Payment providers already provide mechanisms such as idempotency and webhook retries. FlowBridge focuses on orchestrating reliability across the broader transaction lifecycle.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {evidenceData.map((item) => (
            <div key={item.id} className="ev-card">
              <div className="border border-white/[0.08] rounded-xl p-6 bg-[#0f0f0f] flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono tracking-[2px] text-[#00F0FF]/60 uppercase">
                    {item.provider}
                  </span>
                  <span className="text-[10px] font-mono tracking-[2px] text-white/40 uppercase">
                    {item.badge}
                  </span>
                </div>
                <ul className="text-sm text-white/50 space-y-2 mb-6 flex-1">
                  {item.points.map((point, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-xs text-white/30 mr-2">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={item.primaryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono text-[#00F0FF] hover:text-[#00F0FF]/80 transition-colors inline-block mb-3"
                >
                  VIEW OFFICIAL EVIDENCE ↗
                </a>
                {item.secondaryLink && (
                  <a
                    href={item.secondaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-mono text-white/30 hover:text-white/50 transition-colors"
                  >
                    Webhook Validation & Testing
                  </a>
                )}
                <div className="mt-auto pt-4 border-t border-white/[0.06] text-[10px] font-mono">
                  <a
                    href={getSourceUrl(item.source)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white/60"
                  >
                    Official source: <span className="text-[#00F0FF]">
                      {item.source.replace('docs.', '')}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-sm text-white/40 max-w-3xl mx-auto">
          <p>
            References point to official payment-provider documentation and are included for
            technical validation. FlowBridge is an independent prototype and is not affiliated
            with or endorsed by these providers.
          </p>
        </div>
      </div>
    </section>
  )
}