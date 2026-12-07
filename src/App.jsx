import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './lib/gsap'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import ParticleCanvas from './components/ParticleCanvas'
import Marquee from './components/Marquee'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'
import './index.css'

const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact']

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isLoading, setIsLoading] = useState(true)
  const [isHeroReady, setIsHeroReady] = useState(false)

  // Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis stay perfectly in sync
  useEffect(() => {
    if (isLoading) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: !prefersReducedMotion(),
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      autoRaf: false,
    })
    window.__lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      delete window.__lenis
      lenis.destroy()
    }
  }, [isLoading])

  // Once the preloader is gone the page has its real height: re-measure every ScrollTrigger
  useEffect(() => {
    if (isLoading) return undefined
    const refresh = () => ScrollTrigger.refresh()
    const raf = requestAnimationFrame(refresh)
    const timer = setTimeout(refresh, 600)
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      window.removeEventListener('load', refresh)
    }
  }, [isLoading])

  // Scrollspy: IntersectionObserver for active section tracking
  useEffect(() => {
    if (isLoading) return undefined

    const handleScrollTop = () => {
      if (window.scrollY < 180) setActiveSection('hero')
    }
    window.addEventListener('scroll', handleScrollTop, { passive: true })

    const observers = []
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-22% 0px -48% 0px', threshold: 0 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      window.removeEventListener('scroll', handleScrollTop)
      observers.forEach((o) => o.disconnect())
    }
  }, [isLoading])

  return (
    <>
      {isLoading && (
        <Preloader onStartReveal={() => setIsHeroReady(true)} onComplete={() => setIsLoading(false)} />
      )}

      <div className={`min-h-screen bg-[#FFF8F0] text-[#4B2E2B] ${isLoading ? 'h-screen overflow-hidden' : ''}`}>
        <ParticleCanvas />
        <div className="noise-overlay" aria-hidden="true" />
        <Navbar activeSection={activeSection} onSelectSection={setActiveSection} />

        <main className="relative z-10 lg:pl-16">
          <Hero isReady={isHeroReady} />
          <Marquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
        </main>

        {/* dark finale: full-bleed, so it sits outside the padded <main> */}
        <Contact />
        <Footer />
      </div>
    </>
  )
}
