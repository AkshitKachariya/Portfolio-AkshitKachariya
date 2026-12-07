import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { serif, mono } from '../lib/ui'

const NAME = 'PORTFOLIO'

export default function Preloader({ onStartReveal, onComplete }) {
  const root = useRef(null)
  const startRef = useRef(onStartReveal)
  const doneRef = useRef(onComplete)
  const counter = useRef(null)

  useLayoutEffect(() => {
    startRef.current = onStartReveal
    doneRef.current = onComplete
  }, [onStartReveal, onComplete])

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const count = { v: 0 }
      const tl = gsap.timeline()

      if (reduced) {
        tl.add(() => startRef.current?.(), 0.2).add(() => doneRef.current?.(), 0.6)
        return
      }

      tl.from('[data-pre-top], [data-pre-bottom]', { opacity: 0, y: 12, duration: 0.6, ease: 'power3.out' }, 0)
        .from('[data-pre-char]', { yPercent: 120, rotate: 8, duration: 0.9, ease: 'power4.out', stagger: 0.04 }, 0.15)
        .to(count, {
          v: 100,
          duration: 1.9,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, '0')
          },
        }, 0.1)
        .to('[data-pre-bar]', { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0.1)
        // name sweeps up, curtain splits open
        .to('[data-pre-char]', { yPercent: -120, duration: 0.55, ease: 'power3.in', stagger: 0.02 }, 2.1)
        .to('[data-pre-ui]', { opacity: 0, duration: 0.35, ease: 'power2.in' }, 2.15)
        .add(() => startRef.current?.(), 2.45)
        .to('[data-pre-half="top"]', { yPercent: -100, duration: 1, ease: 'power4.inOut' }, 2.45)
        .to('[data-pre-half="bottom"]', { yPercent: 100, duration: 1, ease: 'power4.inOut' }, 2.45)
        .add(() => doneRef.current?.(), 3.4)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root} className="pointer-events-auto fixed inset-0 z-[999999] overflow-hidden">
      {/* split curtain */}
      <div data-pre-half="top" className="absolute inset-x-0 top-0 h-1/2 bg-[#4B2E2B]" />
      <div data-pre-half="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-[#4B2E2B]" />

      <div data-pre-ui className="relative flex h-full flex-col justify-between p-6 text-[#FFF8F0] sm:p-12">
        <div data-pre-top className={`${mono} flex items-center justify-between text-[10px] tracking-widest text-[#C08552] uppercase sm:text-xs`}>
          <span>Portfolio</span>
          <span>Surat, Gujarat</span>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className={`${serif} flex flex-wrap items-center justify-center gap-x-4 text-[2.4rem] leading-tight font-bold tracking-wide sm:gap-x-8 sm:text-7xl lg:text-8xl`} aria-label={NAME}>
            {NAME.split(' ').map((word, wi) => (
              <span key={wi} aria-hidden="true" className="flex">
                {[...word].map((c, ci) => (
                  <span key={ci} className="-my-[0.1em] inline-block overflow-hidden py-[0.1em]">
                    <span data-pre-char className="inline-block">{c}</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
          <p data-pre-bottom className={`${mono} mt-4 text-[10px] tracking-[0.3em] text-[#DEC4AD] uppercase sm:mt-6 sm:text-xs`}>
            Full Stack Web Developer
          </p>
        </div>

        <div data-pre-bottom className="flex items-end justify-between gap-6">
          <div className="flex-1">
            <div className="h-[2px] w-full overflow-hidden bg-[#C08552]/25">
              <div data-pre-bar className="h-full origin-left scale-x-0 bg-[#C08552]" />
            </div>
            <span className={`${mono} mt-3 block text-[10px] tracking-widest text-[#C08552] uppercase sm:text-xs`}>
              Loading experience
            </span>
          </div>
          <span ref={counter} className={`${serif} text-5xl leading-none font-bold text-[#FFF8F0] tabular-nums sm:text-8xl`}>
            000
          </span>
        </div>
      </div>
    </div>
  )
}
