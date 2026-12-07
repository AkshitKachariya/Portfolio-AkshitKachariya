import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

// Smoothly open / close a collapsible block (height 0 <-> auto)
export function animateHeight(el, open) {
  if (!el) return
  const done = () => ScrollTrigger.refresh()
  gsap.killTweensOf(el)
  if (prefersReducedMotion()) {
    gsap.set(el, { height: open ? 'auto' : 0 })
    done()
    return
  }
  gsap.to(el, {
    height: open ? 'auto' : 0,
    duration: 0.65,
    ease: 'power3.inOut',
    onComplete: done,
  })
}

export { gsap, ScrollTrigger }
