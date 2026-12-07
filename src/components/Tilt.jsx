import { useEffect, useRef } from 'react'
import { gsap, canHover, prefersReducedMotion } from '../lib/gsap'

// 3D pointer tilt wrapper. Animates an inner element so card hover styles stay untouched.
export default function Tilt({ children, max = 7, scale = 1.02, className = '', innerClassName = '' }) {
    const outer = useRef(null)
    const inner = useRef(null)

    useEffect(() => {
        if (!canHover() || prefersReducedMotion()) return undefined
        const o = outer.current
        const i = inner.current
        gsap.set(i, { transformPerspective: 900 })
        const rx = gsap.quickTo(i, 'rotationX', { duration: 0.6, ease: 'power3.out' })
        const ry = gsap.quickTo(i, 'rotationY', { duration: 0.6, ease: 'power3.out' })

        let rect = null
        const enter = () => {
            rect = o.getBoundingClientRect()
            gsap.to(i, { scale, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
        }
        const move = (e) => {
            const r = rect || o.getBoundingClientRect()
            const px = (e.clientX - r.left) / r.width - 0.5
            const py = (e.clientY - r.top) / r.height - 0.5
            ry(px * max * 2)
            rx(-py * max * 2)
        }
        const leave = () => {
            rect = null
            rx(0)
            ry(0)
            gsap.to(i, { scale: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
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
    }, [max, scale])

    return (
        <div ref={outer} className={className}>
            <div ref={inner} className={`h-full will-change-transform ${innerClassName}`}>
                {children}
            </div>
        </div>
    )
}
