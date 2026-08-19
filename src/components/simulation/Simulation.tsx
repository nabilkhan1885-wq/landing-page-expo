import { useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/gsap'

const steps = [
  { id: 'request', label: 'Request Received', status: 'normal' },
  { id: 'idempotency', label: 'Idempotency Check', status: 'normal' },
  { id: 'preledger', label: 'Pre-Ledger Check', status: 'highlight' },
  { id: 'balance', label: 'Balance Verified', status: 'normal' },
  { id: 'orchestration', label: 'Orchestration', status: 'normal' },
  { id: 'external', label: 'External Processing', status: 'normal' },
  { id: 'completed', label: 'Final State', status: 'success' },
]

type StepState = 'idle' | 'active' | 'done' | 'warning'

export default function Simulation() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const [running, setRunning] = useState(false)
  const [stepStates, setStepStates] = useState<StepState[]>(steps.map(() => 'idle'))
  const [event1State, setEvent1State] = useState<'idle' | 'active' | 'done'>('idle')
  const [event2State, setEvent2State] = useState<'idle' | 'active' | 'protected'>('idle')
  const [finalMessage, setFinalMessage] = useState<string>('')

  const reset = () => {
    if (timelineRef.current) {
      timelineRef.current.kill()
      timelineRef.current = null
    }
    setRunning(false)
    setStepStates(steps.map(() => 'idle'))
    setEvent1State('idle')
    setEvent2State('idle')
    setFinalMessage('')
  }

  const simulate = () => {
    if (running) return
    reset()

    const reduced = prefersReducedMotion()
    const delay = reduced ? 0.05 : 0.8

    setRunning(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setRunning(false)
        timelineRef.current = null
      },
    })

    timelineRef.current = tl

    const setStep = (index: number, state: StepState) => {
      setStepStates((prev) => prev.map((s, i) => (i === index ? state : s)))
    }

    // Step 0: Request Received
    tl.call(() => setStep(0, 'active'))
      .to({}, { duration: delay })
      .call(() => setStep(0, 'done'))

    // Step 1: Idempotency Check
    tl.call(() => setStep(1, 'active'))
      .to({}, { duration: delay * 0.6 })
      .call(() => {
        setEvent1State('active')
      })
      .to({}, { duration: delay * 0.5 })
      .call(() => {
        setEvent1State('done')
        setStep(1, 'done')
      })

    // Show duplicate event
    tl.to({}, { duration: delay * 0.3 })
      .call(() => {
        setEvent2State('active')
      })
      .to({}, { duration: delay * 0.7 })
      .call(() => {
        setEvent2State('protected')
      })

    // Step 2: Pre-Ledger Check
    tl.to({}, { duration: delay * 0.4 })
      .call(() => setStep(2, 'active'))
      .to({}, { duration: delay })
      .call(() => setStep(2, 'done'))

    // Step 3: Balance Verified
    tl.call(() => setStep(3, 'active'))
      .to({}, { duration: delay * 0.7 })
      .call(() => setStep(3, 'done'))

    // Step 4: Orchestration
    tl.call(() => setStep(4, 'active'))
      .to({}, { duration: delay * 0.8 })
      .call(() => setStep(4, 'done'))

    // Step 5: External Processing
    tl.call(() => setStep(5, 'active'))
      .to({}, { duration: delay })
      .call(() => setStep(5, 'done'))

    // Step 6: Final State
    tl.call(() => setStep(6, 'active'))
      .to({}, { duration: delay * 0.6 })
      .call(() => {
        setStep(6, 'done')
        setFinalMessage('COMPLETED')
      })
  }

  const getStepStyle = (state: StepState, isHighlight: boolean) => {
    if (state === 'active') {
      return isHighlight
        ? 'border-[#00F0FF]/60 bg-[#00F0FF]/10 text-white'
        : 'border-[#00F0FF]/50 bg-[#00F0FF]/5 text-white'
    }
    if (state === 'done') {
      return 'border-white/20 text-white/70'
    }
    if (state === 'warning') {
      return 'border-yellow-400/50 bg-yellow-400/5 text-yellow-300'
    }
    return 'border-white/[0.07] text-white/30'
  }

  return (
    <section ref={sectionRef} id="prototype" className="section-divider py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00F0FF]/15 bg-[#00F0FF]/5 mb-6">
            <span className="font-mono text-[10px] tracking-[3px] text-[#00F0FF]/60 uppercase">
              Interactive Prototype
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white mb-6">
            See the flow.
          </h2>
          <p className="text-base text-white/50 leading-relaxed">
            A simulated demonstration including duplicate event detection and pre-ledger validation.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Timeline */}
          <div>
            <div className="flex flex-col gap-0">
              {steps.map((step, i) => (
                <div key={step.id} className="flex flex-col items-start">
                  <div
                    className={`w-full px-5 py-3.5 border rounded-lg text-sm font-medium transition-all duration-300 ${getStepStyle(
                      stepStates[i],
                      step.status === 'highlight'
                    )}`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{step.label}</span>
                      {stepStates[i] === 'active' && (
                        <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                      )}
                      {stepStates[i] === 'done' && (
                        <span className="text-xs font-mono text-white/30">✓</span>
                      )}
                    </div>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`w-px h-5 ml-6 my-0.5 transition-all duration-500 ${
                        stepStates[i] === 'done' ? 'bg-white/20' : 'bg-white/[0.05]'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={simulate}
                disabled={running}
                className="px-8 py-3.5 bg-white text-[#0A0A0A] rounded-lg font-medium text-sm hover:bg-[#00F0FF] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98]"
              >
                {running ? 'Simulating...' : 'Simulate Transaction'}
              </button>
              <button
                onClick={reset}
                className="px-5 py-3.5 border border-white/15 text-white/50 rounded-lg text-sm hover:border-white/30 hover:text-white/70 transition-all duration-200"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Right — Event Stream */}
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[10px] tracking-[3px] text-white/30 uppercase mb-2">
              Event Stream
            </p>

            {/* Transaction Event */}
            <div
              className={`px-5 py-4 border rounded-lg transition-all duration-500 ${
                event1State === 'idle'
                  ? 'border-white/[0.07] opacity-30'
                  : event1State === 'active'
                  ? 'border-white/30 opacity-100'
                  : 'border-white/15 opacity-70'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-white/80">TRANSACTION #1042</span>
                {event1State === 'done' && (
                  <span className="text-[10px] font-mono text-[#00F0FF]/60 tracking-widest">
                    PROCESSED
                  </span>
                )}
              </div>
            </div>

            {/* Duplicate Event */}
            <div
              className={`px-5 py-4 border rounded-lg transition-all duration-500 ${
                event2State === 'idle'
                  ? 'border-white/[0.07] opacity-20'
                  : event2State === 'active'
                  ? 'border-yellow-400/40 opacity-100 bg-yellow-400/5'
                  : 'border-red-400/30 opacity-80 bg-red-400/5'
              }`}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-sm text-white/80">TRANSACTION #1042</span>
                    {event2State !== 'idle' && (
                      <span className="ml-3 text-[10px] font-mono text-red-400/70 tracking-wider">
                        DUPLICATE
                      </span>
                    )}
                  </div>
                  {event2State === 'protected' && (
                    <span className="text-[10px] font-mono text-red-400/60 tracking-widest">
                      ALREADY SEEN
                    </span>
                  )}
                </div>
                {event2State === 'protected' && (
                  <p className="text-[11px] text-white/30 font-mono">
                    Returned existing result — no duplicate processing
                  </p>
                )}
              </div>
            </div>

            {/* Final Status */}
            <div
              className={`mt-4 p-6 border rounded-xl text-center transition-all duration-700 ${
                finalMessage
                  ? 'border-[#00F0FF]/30 bg-[#00F0FF]/5 opacity-100'
                  : 'border-white/[0.05] opacity-0'
              }`}
            >
              <p className="text-[#00F0FF] font-semibold text-base tracking-wider mb-1">
                {finalMessage}
              </p>
              <p className="font-mono text-[10px] text-white/30 tracking-[2px] uppercase">
                Prototype simulation
              </p>
            </div>

            <p className="mt-4 text-[11px] text-white/25 leading-relaxed font-mono">
              Conceptual demonstration. Not connected to a production financial system.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}