import { useGsap } from '../hooks/useGsap'
import { gsap } from '../lib/gsap'
import { serif, mono, body, outline } from '../lib/ui'
import SplitText from './SplitText'

export default function SectionHeader({ index, label, parts, description, dark = false }) {
    const scope = useGsap((el) => {
        const tl = gsap
            .timeline({
                defaults: { ease: 'power4.out' },
                scrollTrigger: { trigger: el, start: 'top 82%', once: true },
            })
            .from('[data-pill]', { x: -40, opacity: 0, duration: 0.8 }, 0)
            .from('[data-line]', { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: 'power3.inOut' }, 0.1)
            .from('[data-char]', { yPercent: 125, rotate: 7, duration: 1.1, stagger: 0.035 }, 0.15)

        if (el.querySelector('[data-desc]')) {
            tl.from('[data-desc]', { y: 26, opacity: 0, duration: 0.9 }, 0.55)
        }

        // giant ghost number drifts at its own speed
        gsap.fromTo(
            '[data-ghost]',
            { yPercent: 35 },
            {
                yPercent: -35,
                ease: 'none',
                scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
            }
        )
    }, [])

    return (
        <div ref={scope} className="relative mb-10 sm:mb-16">
            <span
                data-ghost
                aria-hidden="true"
                className={`${serif} pointer-events-none absolute -top-8 right-0 select-none text-[6.5rem] leading-none font-bold sm:-top-16 sm:text-[12rem] lg:text-[17rem] ${outline(dark ? 0.28 : 0.32)}`}
            >
                {index}
            </span>

            <div className="relative mb-4 flex items-center gap-3 sm:mb-6">
                <span
                    data-pill
                    className={`${mono} shrink-0 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-widest whitespace-nowrap uppercase sm:text-sm ${dark
                            ? 'border-[#C08552] bg-[#C08552]/15 text-[#DEC4AD]'
                            : 'border-[#C08552] bg-[#F5E9DC] text-[#8C5A3C]'
                        }`}
                >
                    {index} // {label}
                </span>
                <div data-line className="h-px w-16 bg-[#C08552] sm:w-32" />
            </div>

            <h2
                className={`${serif} relative text-[2rem] leading-[1.18] font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl ${dark ? 'text-[#FFF8F0]' : 'text-[#4B2E2B]'
                    }`}
            >
                {parts.map((part, i) => (
                    <span key={i}>
                        {i > 0 && ' '}
                        <SplitText
                            text={part.text}
                            className={part.accent ? 'text-[#C08552] italic' : ''}
                        />
                    </span>
                ))}
            </h2>

            {description && (
                <p
                    data-desc
                    className={`${body} relative mt-3 max-w-xl text-sm sm:mt-5 sm:text-base lg:text-lg ${dark ? 'text-[#DEC4AD]' : 'text-[#6E5034]'
                        }`}
                >
                    {description}
                </p>
            )}
        </div>
    )
}
