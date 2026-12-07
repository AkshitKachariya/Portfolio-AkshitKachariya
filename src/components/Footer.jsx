import { ArrowUp, Heart, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../lib/gsap'
import { serif, body, mono } from '../lib/ui'
import Magnetic from './Magnetic'

const WORD = 'AKSHIT'

export default function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scope = useGsap((el) => {
    // giant wordmark rises letter by letter as the page end comes into view
    gsap.from('[data-foot-char]', {
      yPercent: 110,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.07,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
    gsap.from('[data-foot-in]', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    })
  }, [])

  return (
    <footer ref={scope} className="relative z-10 overflow-hidden bg-[#4B2E2B] px-4 pt-4 pb-28 text-[#FFF8F0] sm:px-6 lg:px-8 lg:pb-8 lg:pl-24">
      <div className="mx-auto max-w-6xl border-t border-[#DEC4AD]/20 pt-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div data-foot-in>
            <h4 className={`${serif} text-xl font-bold`}>Akshit Kachariya</h4>
            <p className={`${body} mt-1 flex items-center justify-center gap-1.5 text-xs text-[#DEC4AD] sm:text-sm md:justify-start`}>
              <MapPin className="h-3.5 w-3.5 text-[#C08552]" />
              <span>Surat, Gujarat, India &bull; Full Stack Web Developer</span>
            </p>
          </div>

          <div data-foot-in className={`${body} flex items-center gap-1.5 text-xs text-[#DEC4AD] sm:text-sm`}>
            <span>Crafted with thoughtful design &amp; clean code</span>
            <Heart className="h-3.5 w-3.5 animate-pulse fill-[#C08552] text-[#C08552]" />
          </div>

          <div data-foot-in className="flex items-center gap-3">
            {[
              { label: 'GitHub profile', href: 'https://github.com/AkshitKachariya', icon: GithubIcon },
              { label: 'LinkedIn profile', href: 'https://in.linkedin.com/in/akshit-kachariya-a2a9aa325', icon: LinkedinIcon },
            ].map(({ label, href, icon }) => {
              const Icon = icon
              return (
                <Magnetic key={label} strength={0.4}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C08552]/60 text-[#FFF8F0] transition-colors duration-300 hover:bg-[#C08552] hover:text-[#4B2E2B]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </Magnetic>
              )
            })}
            <Magnetic strength={0.4}>
              <button
                onClick={scrollToTop}
                aria-label="Back to top"
                data-cursor="Top"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#C08552] text-[#4B2E2B] transition-colors duration-300 hover:bg-[#FFF8F0]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* giant outlined wordmark */}
        <div aria-hidden="true" className="mt-8 flex select-none justify-center sm:mt-10">
          {WORD.split('').map((c, i) => (
            <span key={i} className="-my-[0.05em] inline-block overflow-hidden py-[0.05em]">
              <span
                data-foot-char
                className={`${serif} inline-block text-[clamp(3.6rem,19vw,15rem)] leading-[0.9] font-bold text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_rgba(222,196,173,0.55)] hover:text-[#C08552]`}
              >
                {c}
              </span>
            </span>
          ))}
        </div>

        <p className={`${mono} mt-4 text-center text-[10px] tracking-widest text-[#DEC4AD]/60 uppercase sm:text-xs`}>
          &copy; {new Date().getFullYear()} Akshit Kachariya &mdash; All rights reserved
        </p>
      </div>
    </footer>
  )
}
