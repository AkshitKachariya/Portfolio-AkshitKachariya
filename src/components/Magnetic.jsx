import { useEffect, useRef } from 'react'
import { gsap, canHover, prefersReducedMotion } from '../lib/gsap'

// Child is gently pulled towards the pointer, springs back on leave
export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const outer = useRef(null)
  const inner = useRef(null)

  useEffect(() => {
    if (!canHover() || prefersReducedMotion()) return undefined
    const o = outer.current
    const i = inner.current
    const xTo = gsap.quickTo(i, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(i, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })

    let rect = null
    const enter = () => {
      rect = o.getBoundingClientRect()
    }
    const move = (e) => {
      const r = rect || o.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => {
      rect = null
      xTo(0)
      yTo(0)
    }
    o.addEventListener('mouseenter', enter, { passive: true })
    o.addEventListener('mousemove', move, { passive: true })
    o.addEventListener('mouseleave', leave, { passive: true })
    return () => {
      o.removeEventListener('mouseenter', enter)
      o.removeEventListener('mousemove', move)
      o.removeEventListener('mouseleave', leave)
      gsap.killTweensOf(i)
    }
  }, [strength])

  return (
    <span ref={outer} className={`inline-block ${className}`}>
      <span ref={inner} className="inline-block will-change-transform">
        {children}
      </span>
    </span>
  )
}
