import { useState, useRef } from 'react'
import { Code2, Server, Database, Wrench } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { serif, heading, mono, card, sectionPad, outline } from '../lib/ui'
import SectionHeader from '../components/SectionHeader'
import Tilt from '../components/Tilt'

const skillCategories = [
  { id: 'all', label: 'All Tech' },
  { id: 'frontend', label: 'Frontend', icon: Code2 },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'database', label: 'Database', icon: Database },
  { id: 'tools', label: 'Tools & Design', icon: Wrench },
]

const dv = 'https://cdn.jsdelivr.net/gh/devicons/devicon'
const skillsList = [
  // Frontend
  { name: 'HTML5', category: 'frontend', icon: `${dv}/icons/html5/html5-original.svg`, level: 'Semantic HTML' },
  { name: 'CSS3', category: 'frontend', icon: `${dv}/icons/css3/css3-original.svg`, level: 'Responsive Design' },
  { name: 'Bootstrap', category: 'frontend', icon: `${dv}/icons/bootstrap/bootstrap-original.svg`, level: 'UI Components' },
  { name: 'TailwindCSS', category: 'frontend', icon: `${dv}@latest/icons/tailwindcss/tailwindcss-original.svg`, level: 'Utility Styling' },
  { name: 'JavaScript', category: 'frontend', icon: `${dv}/icons/javascript/javascript-original.svg`, level: 'ES6+ Logic' },
  { name: 'ReactJS', category: 'frontend', icon: `${dv}/icons/react/react-original.svg`, level: 'Component Development' },

  // Backend
  { name: 'Node.js', category: 'backend', icon: `${dv}/icons/nodejs/nodejs-original.svg`, level: 'Runtime & REST APIs' },
  { name: 'Express.js', category: 'backend', icon: `${dv}/icons/express/express-original.svg`, level: 'Routing & Middleware' },

  // Database
  { name: 'MongoDB', category: 'database', icon: `${dv}/icons/mongodb/mongodb-original.svg`, level: 'Document Store' },

  // Tools
  { name: 'GitHub', category: 'tools', icon: `${dv}/icons/github/github-original.svg`, level: 'Version Control' },
  { name: 'Postman', category: 'tools', icon: `${dv}@latest/icons/postman/postman-original.svg`, level: 'API Testing' },
  { name: 'Figma', category: 'tools', icon: `${dv}/icons/figma/figma-original.svg`, level: 'UI / UX Design' },
  { name: 'Canva', category: 'tools', icon: `${dv}@latest/icons/canva/canva-original.svg`, level: 'Visual Layouts' },
]

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all')
  const filterScrollRef = useRef(null)
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const scrollLeftRef = useRef(0)
  const hasMovedRef = useRef(false)
  const firstRun = useRef(true)

  // Cards animate in on scroll the first time, then re-animate every time the filter changes
  const scope = useGsap(() => {
    const cards = gsap.utils.toArray('[data-skill]')
    const isFirst = firstRun.current
    firstRun.current = false

    gsap.fromTo(
      cards,
      { y: 70, opacity: 0, scale: 0.8, rotationX: -35, transformPerspective: 700 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotationX: 0,
        duration: isFirst ? 1 : 0.65,
        ease: 'back.out(1.4)',
        stagger: { each: 0.05, from: 'start' },
        scrollTrigger: isFirst ? { trigger: '[data-skill-grid]', start: 'top 85%', once: true } : undefined,
        onComplete: () => gsap.set(cards, { clearProps: 'transform' }),
      }
    )
    if (!isFirst) requestAnimationFrame(() => ScrollTrigger.refresh())

    // background word slides sideways with scroll
    gsap.fromTo(
      '[data-ghost-word]',
      { xPercent: 8 },
      { xPercent: -28, ease: 'none', scrollTrigger: { trigger: '[data-skill-grid]', start: 'top bottom', end: 'bottom top', scrub: true } }
    )
  }, [activeTab])

  const handleMouseDown = (e) => {
    isDraggingRef.current = true
    hasMovedRef.current = false
    startXRef.current = e.pageX - (filterScrollRef.current?.offsetLeft || 0)
    scrollLeftRef.current = filterScrollRef.current?.scrollLeft || 0
  }
  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !filterScrollRef.current) return
    const x = e.pageX - filterScrollRef.current.offsetLeft
    const walk = (x - startXRef.current) * 1.5
    if (Math.abs(walk) > 4) hasMovedRef.current = true
    filterScrollRef.current.scrollLeft = scrollLeftRef.current - walk
  }
  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false
  }
  const handleFilterClick = (catId) => {
    if (hasMovedRef.current) {
      hasMovedRef.current = false
      return
    }
    setActiveTab(catId)
  }
  const handleWheel = (e) => {
    if (e.deltaY !== 0 && filterScrollRef.current) filterScrollRef.current.scrollLeft += e.deltaY
  }

  const filteredSkills = activeTab === 'all' ? skillsList : skillsList.filter((s) => s.category === activeTab)

  return (
    <section ref={scope} id="skills" className={`${sectionPad} overflow-hidden`}>
      {/* sliding ghost word */}
      <div
        data-ghost-word
        aria-hidden="true"
        className={`${serif} pointer-events-none absolute top-1/2 left-0 -z-10 -translate-y-1/2 text-[9rem] leading-none font-bold whitespace-nowrap select-none sm:text-[18rem] ${outline(0.18)}`}
      >
        STACK STACK
      </div>

      <SectionHeader
        index="02"
        label="Technical Skills"
        parts={[{ text: 'Tools &' }, { text: 'Technologies', accent: true }]}
        description="Technologies and tools I've worked with and continue to grow in throughout my development journey."
      />

      <div className="mb-8 flex sm:mb-12">
        <div
          ref={filterScrollRef}
          data-lenis-prevent
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="flex max-w-full shrink-0 cursor-grab touch-pan-x flex-nowrap items-center gap-1.5 overflow-x-auto overscroll-x-contain rounded-full border border-[#C08552] bg-[#F5E9DC] p-1.5 shadow-sm select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {skillCategories.map((cat) => {
            const isActive = activeTab === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => handleFilterClick(cat.id)}
                className={`${heading} shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-300 select-none active:scale-95 sm:px-5 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'bg-[#8C5A3C] font-semibold text-[#FFF8F0] shadow-md'
                    : 'text-[#6E5034] hover:bg-[#DEC4AD]/60 hover:text-[#4B2E2B]'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      <div data-skill-grid className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
        {filteredSkills.map((skill) => (
          <div key={skill.name} data-skill>
            <Tilt max={14} scale={1.05} innerClassName={`${card} group flex flex-col items-center p-2.5 text-center sm:p-6`}>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DEC4AD] bg-[#FFF8F0] p-2 shadow-sm transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110 group-hover:border-[#8C5A3C] sm:mb-4 sm:h-16 sm:w-16 sm:rounded-2xl sm:p-3.5">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
              <h3 className={`${heading} text-[11px] leading-tight font-bold text-[#4B2E2B] transition-colors group-hover:text-[#8C5A3C] sm:text-base`}>
                {skill.name}
              </h3>
              <span className={`${mono} mt-0.5 text-[9px] leading-tight font-medium text-[#8C5A3C] sm:mt-1 sm:text-sm`}>
                {skill.level}
              </span>
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  )
}
