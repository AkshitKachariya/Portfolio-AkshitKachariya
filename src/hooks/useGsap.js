import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Scoped GSAP effect. `callback(el)` runs inside a gsap.context so every tween /
 * ScrollTrigger created in it is reverted on cleanup. It may return a cleanup fn.
 * Skipped completely for users who prefer reduced motion (content stays visible).
 */
export function useGsap(callback, deps = []) {
    const scope = useRef(null)

    useLayoutEffect(() => {
        if (prefersReducedMotion()) return undefined
        let cleanup
        const ctx = gsap.context(() => {
            cleanup = callback(scope.current)
        }, scope)
        return () => {
            if (typeof cleanup === 'function') cleanup()
            ctx.revert()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps)

    return scope
}
