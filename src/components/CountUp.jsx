import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

const fmt = (v, decimals, prefix, suffix) => `${prefix}${v.toFixed(decimals)}${suffix}`

// Number that counts up when scrolled into view
export default function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 1.8, className = '' }) {
    const ref = useRef(null)

    useLayoutEffect(() => {
        if (prefersReducedMotion()) return undefined
        const el = ref.current
        const obj = { v: 0 }
        el.textContent = fmt(0, decimals, prefix, suffix)
        const tween = gsap.to(obj, {
            v: to,
            duration,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            onUpdate: () => {
                el.textContent = fmt(obj.v, decimals, prefix, suffix)
            },
        })
        return () => {
            tween.scrollTrigger?.kill()
            tween.kill()
            el.textContent = fmt(to, decimals, prefix, suffix)
        }
    }, [to, decimals, prefix, suffix, duration])

    return (
        <span ref={ref} className={className}>
            {fmt(to, decimals, prefix, suffix)}
        </span>
    )
}
