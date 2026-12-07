import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { serif } from '../lib/ui'

const items = ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JavaScript', 'Figma', 'Postman']

// A band whose speed + skew react to scroll velocity (Lenis)
function Row({ reverse = false, className = '', italic = false }) {
    const wrap = useRef(null)
    const track = useRef(null)

    useEffect(() => {
        if (prefersReducedMotion()) return undefined
        const setSkew = gsap.quickSetter(wrap.current, 'skewX', 'deg')
        const setX = gsap.quickSetter(track.current, 'xPercent')
        const sign = reverse ? -1 : 1
        let x = reverse ? -50 : 0
        let dir = 1
        let lastSkew = 0

        const tick = () => {
            const v = window.__lenis?.velocity ?? 0
            if (v > 0.2) dir = 1
            else if (v < -0.2) dir = -1
            const speed = 3 + Math.min(Math.abs(v) * 0.35, 24)
            x = gsap.utils.wrap(-50, 0, x - sign * dir * (speed / 60) * gsap.ticker.deltaRatio(60))
            setX(x)
            const nextSkew = Math.abs(v) < 0.05 ? 0 : gsap.utils.clamp(-9, 9, -v * 0.1)
            if (Math.abs(nextSkew - lastSkew) > 0.01 || (nextSkew === 0 && lastSkew !== 0)) {
                lastSkew = nextSkew
                setSkew(nextSkew)
            }
        }
        gsap.ticker.add(tick)
        return () => gsap.ticker.remove(tick)
    }, [reverse])

    const group = (key) => (
        <div key={key} aria-hidden="true" className="flex shrink-0 items-center">
            {items.map((t) => (
                <span key={t} className="flex items-center">
                    <span className={`${serif} px-4 text-2xl font-bold tracking-tight whitespace-nowrap sm:px-7 sm:text-4xl lg:text-5xl ${italic ? 'italic' : ''}`}>
                        {t}
                    </span>
                    <span className="text-base text-[#C08552] sm:text-2xl">✦</span>
                </span>
            ))}
        </div>
    )

    return (
        <div className={`-ml-[10%] w-[120%] overflow-hidden ${className}`}>
            <div ref={wrap} className="will-change-transform">
                <div ref={track} className="flex w-max will-change-transform">
                    {group('a')}
                    {group('b')}
                </div>
            </div>
        </div>
    )
}

export default function Marquee() {
    return (
        <div className="relative z-10 space-y-2.5 overflow-hidden py-8 sm:space-y-3.5 sm:py-14 lg:-ml-16 lg:w-[calc(100%+4rem)]" aria-label="Technologies I work with">
            <Row className="-rotate-1 bg-[#4B2E2B] py-2.5 text-[#FFF8F0] shadow-[0_12px_32px_-12px_rgba(75,46,43,0.45)] sm:py-3.5" />
            <Row
                reverse
                italic
                className="-rotate-1 bg-[#C08552] py-2.5 text-[#4B2E2B] shadow-[0_12px_32px_-12px_rgba(75,46,43,0.35)] sm:py-3.5"
            />
        </div>
    )
}
