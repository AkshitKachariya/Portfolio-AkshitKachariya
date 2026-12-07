import { useRef, useEffect } from 'react'
import {
  Home,
  User,
  Wrench,
  Briefcase,
  Layers,
  GraduationCap,
  Mail,
} from 'lucide-react'

const navItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export default function Navbar({ activeSection, onSelectSection }) {
  const progressRef = useRef(null)

  useEffect(() => {
    let ticking = false

    const updateProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0 && progressRef.current) {
        const ratio = Math.min(1, Math.max(0, window.scrollY / totalHeight))
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateProgress)
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    updateProgress()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    onSelectSection?.(id)
    if (id === 'hero') {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 0.9 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -20, duration: 0.9 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Top Reading Progress Bar (GPU accelerated scaleX) */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[99999] bg-[#DEC4AD]/40 pointer-events-none">
        <div
          ref={progressRef}
          className="h-full bg-[#8C5A3C] origin-left will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Desktop Left-Side Vertical Icon Dock */}
      <aside
        aria-label="Sidebar Navigation"
        className="hidden lg:flex fixed left-6 xl:left-8 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-2 p-2.5 rounded-full bg-[#F5E9DC]/90 backdrop-blur-md border border-[#C08552] shadow-[0_10px_30px_rgba(75,46,43,0.16)]"
      >
        {/* Navigation Section Icons Only */}
        <div className="flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative group magnetic-hover w-11 h-11 xl:w-12 xl:h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-90 ${isActive
                  ? 'bg-[#8C5A3C] text-[#FFF8F0] shadow-md scale-110 ring-2 ring-[#C08552]/40'
                  : 'text-[#6E5034] hover:text-[#4B2E2B] hover:bg-[#DEC4AD]/60 hover:scale-110'
                  }`}
                aria-label={item.label}
              >
                <Icon className="w-5 h-5 xl:w-5.5 xl:h-5.5" />

                {/* Hover Tooltip - Section Name */}
                <div className="pointer-events-none absolute left-full ml-3.5 px-3.5 py-1.5 rounded-xl bg-[#4B2E2B] text-[#FFF8F0] text-xs xl:text-sm font-sans-heading font-semibold whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl flex items-center">
                  <span>{item.label}</span>
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#4B2E2B]" />
                </div>
              </button>
            )
          })}
        </div>
      </aside>

      {/* Mobile & Tablet Bottom Floating Dock — sizes step down below 360px so all 7 icons always fit without hidden scroll */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-3.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 min-[360px]:gap-1.5 sm:gap-2.5 px-2 min-[360px]:px-3 sm:px-4 py-2 rounded-full bg-[#F5E9DC]/90 backdrop-blur-md border border-[#C08552] shadow-[0_10px_28px_rgba(75,46,43,0.22)] max-w-[94vw] overflow-x-auto no-scrollbar"
      >
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative group w-8 h-8 min-[360px]:w-9.5 min-[360px]:h-9.5 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 transition-transform touch-manipulation active:scale-90 cursor-pointer ${isActive
                ? 'bg-[#8C5A3C] text-[#FFF8F0] shadow-sm scale-105'
                : 'text-[#6E5034] hover:bg-[#DEC4AD]/60'
                }`}
              aria-label={item.label}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )
        })}
      </nav>
    </>
  )
}