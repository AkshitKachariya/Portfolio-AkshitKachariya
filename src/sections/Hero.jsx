import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Mail, MapPin, Layers, Code2 } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap, canHover, prefersReducedMotion } from '../lib/gsap'
import { emailHref } from '../lib/contact'
import { serif, heading, body, mono, btnPrimary, btnSecondary, card } from '../lib/ui'
import Magnetic from '../components/Magnetic'
import Tilt from '../components/Tilt'

const roles = ['Full Stack Web Developer', 'MERN Stack Developer', 'React Specialist', 'UI/UX Explorer']

const FIRST = 'Akshit'
const LAST = 'Kachariya'

const dev = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'
const floaters = [
  { name: 'React', icon: `${dev}/react/react-original.svg`, pos: 'top-[17%] left-[3%] xl:left-[5%]', depth: 1.3, show: '' },
  { name: 'Node.js', icon: `${dev}/nodejs/nodejs-original.svg`, pos: 'top-[13%] right-[4%] xl:right-[7%]', depth: 0.8, show: '' },
  { name: 'MongoDB', icon: `${dev}/mongodb/mongodb-original.svg`, pos: 'top-[54%] left-[1%] xl:left-[3%]', depth: 1.8, show: 'hidden lg:block' },
  { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', pos: 'top-[50%] right-[1%] xl:right-[3%]', depth: 1.1, show: 'hidden lg:block' },
  { name: 'Express', icon: `${dev}/express/express-original.svg`, pos: 'bottom-[26%] left-[10%]', depth: 0.6, show: 'hidden xl:block' },
  { name: 'Figma', icon: `${dev}/figma/figma-original.svg`, pos: 'bottom-[30%] right-[11%]', depth: 1.5, show: 'hidden xl:block' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.2 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

function NameLine({ text, startIndex }) {
  const hoverIn = (e) => {
    if (prefersReducedMotion()) return
    const el = e.currentTarget
    gsap.fromTo(
      el,
      { skewX: 0, y: 0, color: '#C08552' },
      {
        skewX: -12,
        y: -4,
        duration: 0.22,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => gsap.set(el, { skewX: 0, y: 0, clearProps: 'color' }),
      }
    )
  }
  return (
    <span className="inline-flex">
      {[...text].map((c, i) => (
        <span key={i} className="-mx-[0.16em] -my-[0.22em] inline-block overflow-hidden px-[0.16em] py-[0.22em] align-bottom">
          <span
            data-hero-char
            data-i={startIndex + i}
            onMouseEnter={hoverIn}
            className={`inline-block will-change-transform ${i === 0 ? 'text-[#4B2E2B]' : 'text-[#8C5A3C]'}`}
          >
            {c}
          </span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ isReady = true }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const roleRef = useRef(null)
  const firstRole = useRef(true)
  const href = emailHref()

  const scope = useGsap(
    (el) => {
      // start hidden (before the preloader curtain opens)
      gsap.set('[data-hero-char]', { yPercent: 125, rotate: 9 })
      gsap.set('[data-hero-fade]', { opacity: 0, y: 36 })
      gsap.set('[data-hero-float]', { opacity: 0, scale: 0.4, rotate: -20 })
      gsap.set('[data-hero-badge]', { opacity: 0, scale: 0.4 })

      // endless idle motion
      gsap.to('[data-bob]', {
        y: (i) => (i % 2 ? -16 : 16),
        duration: (i) => 2.6 + i * 0.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      gsap.to('[data-spin]', { rotation: 360, duration: 24, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })

      // pointer parallax per depth layer
      let off
      if (canHover()) {
        const layers = gsap.utils.toArray('[data-depth]').map((n) => ({
          x: gsap.quickTo(n, 'x', { duration: 1.2, ease: 'power3' }),
          y: gsap.quickTo(n, 'y', { duration: 1.2, ease: 'power3' }),
          d: parseFloat(n.dataset.depth),
        }))
        const move = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          layers.forEach((l) => {
            l.x(nx * l.d * 46)
            l.y(ny * l.d * 46)
          })
        }
        window.addEventListener('mousemove', move, { passive: true })
        off = () => window.removeEventListener('mousemove', move)
      }

      if (!isReady) return off

      // entrance
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to('[data-hero-char]', { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.05 }, 0)
        .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, stagger: 0.11 }, 0.35)
        .to('[data-hero-float]', { opacity: 1, scale: 1, rotate: 0, duration: 1.2, stagger: 0.12, ease: 'back.out(1.7)' }, 0.8)
        .to('[data-hero-badge]', { opacity: 1, scale: 1, duration: 1.2, ease: 'back.out(1.5)' }, 1.1)

      // scroll exit: letters scatter apart while the block drifts up
      const exit = { trigger: el, start: 'top top', end: 'bottom 20%', scrub: 0.6 }
      gsap.to('[data-hero-char]', {
        x: (_, t) => (parseInt(t.dataset.i, 10) - 7) * 22,
        y: (_, t) => -20 - (parseInt(t.dataset.i, 10) % 3) * 22,
        ease: 'none',
        scrollTrigger: exit,
      })
      gsap.to('[data-hero-content]', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { ...exit, start: '30% top' } })
      gsap.to('[data-hero-floats]', { yPercent: -40, ease: 'none', scrollTrigger: exit })

      return off
    },
    [isReady]
  )

  // rotate roles with a masked slide
  useEffect(() => {
    if (!isReady) return undefined
    const el = roleRef.current
    const id = setInterval(() => {
      if (prefersReducedMotion()) return setRoleIndex((p) => (p + 1) % roles.length)
      gsap.to(el, {
        yPercent: -120,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => setRoleIndex((p) => (p + 1) % roles.length),
      })
    }, 2800)
    return () => {
      clearInterval(id)
      gsap.killTweensOf(el)
    }
  }, [isReady])

  useLayoutEffect(() => {
    if (firstRole.current) {
      firstRole.current = false
      return
    }
    if (prefersReducedMotion()) return
    gsap.fromTo(roleRef.current, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
  }, [roleIndex])

  const highlights = [
    { icon: MapPin, label: 'Location', node: 'Surat, Gujarat' },
    { icon: Layers, label: 'Core Stack', node: 'MERN & Full Stack' },
    {
      icon: Mail,
      label: 'Inquiries',
      node: (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          className="transition-colors hover:text-[#8C5A3C]"
        >
          Email Directly &rarr;
        </a>
      ),
    },
  ]

  return (
    <section
      ref={scope}
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center px-4 pt-20 pb-14 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8"
    >
      {/* floating tech stickers (parallax depth + idle bob) */}
      <div data-hero-floats className="pointer-events-none absolute inset-0">
        {floaters.map((f) => (
          <div key={f.name} data-depth={f.depth} className={`absolute ${f.pos} ${f.show}`}>
            <div data-bob>
              <div
                data-hero-float
                className={`${mono} flex items-center gap-2 rounded-2xl border border-[#C08552]/60 bg-[#F5E9DC]/90 px-3 py-2 text-xs font-semibold text-[#4B2E2B] shadow-[0_14px_30px_-12px_rgba(75,46,43,0.35)] backdrop-blur sm:text-sm`}
              >
                <img src={f.icon} alt="" className="h-5 w-5 sm:h-6 sm:w-6" onError={(e) => (e.currentTarget.style.display = 'none')} />
                {f.name}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div data-hero-content className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center xl:max-w-6xl">
        <p data-hero-fade className={`${heading} mb-3 text-xs font-bold tracking-[0.25em] text-[#8C5A3C] uppercase sm:mb-4 sm:text-sm lg:text-base`}>
          Hello, World! I&apos;m
        </p>

        <div data-depth="0.35">
          <h1
            aria-label="Akshit Kachariya"
            className={`${serif} mb-5 text-[clamp(2.35rem,10.6vw,3.75rem)] leading-[1.15] font-bold tracking-tight whitespace-nowrap select-none sm:mb-8 sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl`}
          >
            <span aria-hidden="true">
              <NameLine text={FIRST} startIndex={0} />
              <span className="inline-block w-2 sm:w-4 lg:w-6" />
              <NameLine text={LAST} startIndex={FIRST.length} />
            </span>
          </h1>
        </div>

        <div
          data-hero-fade
          className="mb-4 inline-flex max-w-full items-center justify-center gap-2.5 rounded-full border border-[#C08552]/80 bg-[#F5E9DC] px-4 py-1.5 shadow-sm sm:mb-6 sm:px-7 sm:py-2.5"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C08552] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8C5A3C]" />
          </span>
          <span className="inline-flex h-7 items-center overflow-hidden sm:h-9">
            <span
              ref={roleRef}
              className={`${heading} text-xs font-bold tracking-wide whitespace-nowrap text-[#4B2E2B] sm:text-base lg:text-lg`}
            >
              {roles[roleIndex]}
            </span>
          </span>
        </div>

        <p
          data-hero-fade
          className={`${body} mb-7 max-w-2xl px-2 text-[13px] leading-relaxed text-[#6E5034] sm:mb-11 sm:text-lg lg:max-w-3xl lg:text-xl xl:text-2xl`}
        >
          Crafting modern, performant web experiences with clean code and thoughtful design — turning ideas into
          digital reality.
        </p>

        <div data-hero-fade className="mb-8 flex flex-row items-center justify-center gap-3 sm:mb-14">
          <Magnetic strength={0.3}>
            <button onClick={() => scrollTo('projects')} className={btnPrimary} data-cursor="Go">
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button onClick={() => scrollTo('contact')} className={btnSecondary} data-cursor="Hi!">
              <span>Let&apos;s Connect</span>
              <Code2 className="h-4 w-4 shrink-0 text-[#8C5A3C] transition-transform duration-300 group-hover:rotate-12" />
            </button>
          </Magnetic>
        </div>

        <div className="grid w-full max-w-3xl grid-cols-3 gap-2 text-left sm:gap-4 lg:max-w-4xl">
          {highlights.map((h) => {
            const Icon = h.icon
            return (
              <div key={h.label} data-hero-fade>
                <Tilt max={9} innerClassName={`${card} group p-2.5 sm:p-5 lg:p-6`}>
                  <div className={`${mono} mb-1 flex items-center gap-1 text-[9px] font-bold tracking-wider text-[#8C5A3C] uppercase sm:mb-2 sm:gap-2 sm:text-xs lg:text-sm`}>
                    <Icon className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-12 sm:h-4 sm:w-4" />
                    <span className="truncate">{h.label}</span>
                  </div>
                  <p className={`${heading} text-[11px] leading-tight font-bold break-words text-[#4B2E2B] sm:text-base lg:text-lg`}>
                    {h.node}
                  </p>
                </Tilt>
              </div>
            )
          })}
        </div>

        <button
          data-hero-fade
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          className="mt-9 inline-flex cursor-pointer flex-col items-center gap-1.5 text-[#8C5A3C]/80 transition-colors hover:text-[#4B2E2B] sm:mt-12"
        >
          <span className={`${mono} text-[10px] tracking-[0.2em] uppercase sm:text-xs`}>Scroll</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#C08552] p-1">
            <span className="h-2 w-1 animate-bounce rounded-full bg-[#8C5A3C]" />
          </span>
        </button>
      </div>

      {/* rotating text badge */}
      <div data-depth="0.9" className="absolute right-[4%] bottom-[7%] hidden md:block xl:right-[6%]">
        <div data-hero-badge className="relative h-32 w-32 lg:h-40 lg:w-40">
          <svg data-spin viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
            </defs>
            <text fontSize="13" fill="#8C5A3C" className="font-[family-name:IBM_Plex_Mono,monospace] font-semibold uppercase">
              <textPath href="#badge-circle" textLength="496" lengthAdjust="spacing">
                Full Stack • MERN Stack • Web Developer •
              </textPath>
            </text>
          </svg>
          <span className={`${serif} absolute inset-0 flex items-center justify-center text-3xl font-bold text-[#4B2E2B] lg:text-4xl`}>
            AK
          </span>
        </div>
      </div>
    </section>
  )
}
