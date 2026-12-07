import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { ExternalLink, CheckCircle2, X, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '../components/Icons'
import { useGsap } from '../hooks/useGsap'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { serif, heading, body, mono, btnPrimary, chip, sectionPad, outline } from '../lib/ui'
import SectionHeader from '../components/SectionHeader'
import Magnetic from '../components/Magnetic'

const projectsData = [
  {
    id: '02',
    title: 'StudXWork',
    subtitle: 'Student Hustle Hub',
    image: 'studxwork-cover-image.jpg',
    github: 'https://github.com/AkshitKachariya/Project---StudXWork-Student-Hustle-Hub',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    overview:
      'StudXWork - Student Hustle Hub is a full-stack platform designed to connect students and recruiters in a single ecosystem. The platform enables students to discover job opportunities, apply for tasks, access study materials, communicate with recruiters, and manage their activities through an intuitive and responsive interface. Recruiters can post jobs and tasks, manage applications, and connect with potential candidates, while administrators oversee platform operations, user management, support requests, notices, and overall system functionality.',
    challenge:
      'The main challenge was developing a scalable multi-role platform with secure authentication, job/task management, messaging, wallet functionality, and role-based access control while maintaining a responsive and user-friendly experience across all modules.',
    solution:
      'The project was developed using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB. The platform connects students and recruiters through job postings, task management, study resources, messaging, wallet management, and application tracking, supported by dedicated Student, Recruiter, and Admin Panels.',
    stats: [
      { stat: '3', label: 'Dedicated Roles' },
      { stat: 'Real-time', label: 'Chat Messaging' },
      { stat: 'Secure', label: 'JWT Auth' },
    ],
    results: [
      'Responsive and user-friendly Student Hustle Hub platform',
      'Secure login & role-based authentication system',
      'Efficient job, task, and application management',
      'Integrated real-time messaging and communication',
      'Wallet, request, and support management features',
      'Modern UI/UX with cross-device compatibility',
    ],
  },
  {
    id: '01',
    title: 'Asopalav',
    subtitle: 'The Cloth Store',
    image: 'asopalav-cover-image.jpg',
    github: 'https://github.com/AkshitKachariya/DummyProject---Asopalav---The-Cloth-Store',
    tech: ['HTML5', 'CSS3', 'Tailwind', 'JavaScript'],
    overview:
      'Asopalav - The Cloth Store is a dummy E-commerce website developed for men’s and women’s fashion shopping. The platform allows users to browse clothing categories, view product details, manage carts, and place orders through a responsive and user-friendly interface.',
    challenge:
      'The main challenge was building a complete eCommerce system with both Admin Panel and User Panel while maintaining responsive design, smooth navigation, secure authentication, and proper product/order management.',
    solution:
      'The project was developed using HTML, CSS, Tailwind CSS, and JavaScript. The system includes an Admin Panel for managing products, categories, users, orders, store locations, and branding.',
    stats: [
      { stat: '100%', label: 'Responsive' },
      { stat: '2', label: 'Panels (Admin & User)' },
      { stat: 'Full-Stack', label: 'Admin & Cart Flow' },
    ],
    results: [
      'Responsive online clothing store',
      'Secure login & authentication system',
      'Organized category & product management',
      'Efficient order handling & UI/UX design',
    ],
  },
]

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'solution', label: 'Solution' },
  { id: 'results', label: 'Results' },
]

function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview')
  const backdropRef = useRef(null)
  const sheetRef = useRef(null)
  const tabRef = useRef(null)
  const closing = useRef(false)
  const firstTab = useRef(true)

  const requestClose = useCallback(() => {
    if (closing.current) return
    closing.current = true
    if (prefersReducedMotion()) return onClose()
    gsap
      .timeline({ onComplete: onClose })
      .to(sheetRef.current, { y: 70, opacity: 0, scale: 0.96, duration: 0.35, ease: 'power3.in' })
      .to(backdropRef.current, { opacity: 0, duration: 0.25 }, '<0.1')
  }, [onClose])

  // open animation
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.from(backdropRef.current, { opacity: 0, duration: 0.35 })
      gsap.from(sheetRef.current, { y: 90, opacity: 0, scale: 0.95, duration: 0.7, ease: 'power4.out' })
      gsap.from('[data-modal-in]', { y: 22, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07, delay: 0.25 })
    }, backdropRef)
    return () => ctx.revert()
  }, [])

  // tab content cross-fade
  useLayoutEffect(() => {
    if (firstTab.current) {
      firstTab.current = false
      return
    }
    if (prefersReducedMotion() || !tabRef.current) return
    gsap.fromTo(tabRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
  }, [activeTab])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') requestClose()
    }
    const preventBgScroll = (e) => {
      if (backdropRef.current && e.target === backdropRef.current) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    const backdropEl = backdropRef.current
    backdropEl?.addEventListener('wheel', preventBgScroll, { passive: false })
    backdropEl?.addEventListener('touchmove', preventBgScroll, { passive: false })

    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
      window.__lenis?.start()
      window.removeEventListener('keydown', handleKeyDown)
      backdropEl?.removeEventListener('wheel', preventBgScroll)
      backdropEl?.removeEventListener('touchmove', preventBgScroll)
    }
  }, [requestClose])

  return createPortal(
    <div
      ref={backdropRef}
      data-lenis-prevent
      className="fixed inset-0 z-[999999] flex items-end justify-center overflow-hidden overscroll-contain bg-[#452829]/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={requestClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div
        ref={sheetRef}
        data-lenis-prevent
        className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-3xl border-t-2 border-[#C08552] bg-[#FFF8F0] p-4 shadow-2xl sm:max-h-[90dvh] sm:rounded-3xl sm:border sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-1 mb-3 h-1.5 w-12 rounded-full bg-[#C08552]/40 sm:hidden" />

        <div className="sticky -top-4 z-20 mb-4 flex items-center justify-between gap-3 border-b border-[#DEC4AD] bg-[#FFF8F0] pt-2 pb-3.5 sm:-top-8">
          <div className="min-w-0 pr-2">
            <h3 className={`${serif} text-2xl leading-tight font-bold break-words text-[#4B2E2B] sm:text-4xl`}>{project.title}</h3>
            <p className={`${body} mt-0.5 text-sm font-semibold break-words text-[#8C5A3C] sm:text-lg`}>{project.subtitle}</p>
          </div>
          <button
            onClick={requestClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C08552] bg-[#F5E9DC] text-[#4B2E2B] shadow-sm transition-all duration-300 hover:rotate-90 hover:bg-[#8C5A3C] hover:text-[#FFF8F0]"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
          <div data-modal-in className="flex flex-col justify-between gap-3 sm:gap-4 lg:col-span-5">
            <div className="flex h-36 items-center justify-center overflow-hidden rounded-xl border border-[#C08552] bg-[#F5E9DC]/50 p-2 shadow-inner sm:h-48 sm:rounded-2xl lg:aspect-[4/3] lg:h-auto">
              <img src={project.image} alt={project.title} className="h-full w-full rounded-lg object-contain sm:rounded-xl" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {project.stats.map((s) => (
                <div key={s.label} className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#C08552] bg-[#F5E9DC]/70 p-2 text-center sm:p-3">
                  <div className={`${heading} text-xs leading-tight font-bold break-words text-[#8C5A3C] sm:text-base`}>{s.stat}</div>
                  <div className={`${mono} mt-1 text-[9px] leading-tight font-semibold tracking-tight break-words text-[#6E5034] uppercase sm:text-xs`}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div data-modal-in className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-5 sm:gap-2">
                {project.tech.map((t) => (
                  <span key={t} className={`${mono} rounded-md border border-[#DEC4AD] bg-[#F5E9DC] px-2.5 py-1 text-[11px] font-medium text-[#6E5034] sm:text-sm`}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="mb-3.5 grid grid-cols-4 gap-1 border-b border-[#DEC4AD] pb-2.5 sm:gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${mono} cursor-pointer rounded-lg px-1.5 py-1.5 text-center text-[11px] font-medium whitespace-nowrap transition-all sm:px-4 sm:py-2 sm:text-base ${
                      activeTab === tab.id ? 'bg-[#8C5A3C] font-bold text-[#FFF8F0] shadow-sm' : 'text-[#6E5034] hover:bg-[#F5E9DC] hover:text-[#4B2E2B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div ref={tabRef} className={`${body} min-h-[110px] text-[13px] leading-relaxed text-[#6E5034] sm:min-h-[140px] sm:text-lg`}>
                {activeTab === 'overview' && <p>{project.overview}</p>}
                {activeTab === 'challenge' && <p>{project.challenge}</p>}
                {activeTab === 'solution' && <p>{project.solution}</p>}
                {activeTab === 'results' && (
                  <div className="space-y-2.5">
                    {project.results.map((res) => (
                      <div key={res} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A3C] sm:h-5 sm:w-5" />
                        <span className="font-medium text-[#4B2E2B]">{res}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DEC4AD] pt-4 sm:mt-6">
              <span className={`${mono} text-xs text-[#6E5034] sm:text-sm`}>Full Stack Application</span>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} w-full sm:w-auto`}
              >
                <GithubIcon className="h-4 w-4" />
                <span>View on GitHub</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  const scope = useGsap(() => {
    const cards = gsap.utils.toArray('[data-project]')

    cards.forEach((card) => {
      const enter = card.querySelector('[data-project-enter]')
      const img = card.querySelector('[data-project-img]')
      const num = card.querySelector('[data-project-num]')

      // entrance: card rises + tilts flat, details cascade
      gsap
        .timeline({ scrollTrigger: { trigger: card, start: 'top 85%', once: true }, defaults: { ease: 'power4.out' } })
        .from(enter, { y: 120, opacity: 0, rotateX: -10, transformPerspective: 1000, duration: 1.3 }, 0)
        .from(card.querySelectorAll('[data-project-in]'), { y: 30, opacity: 0, duration: 0.9, stagger: 0.09 }, 0.35)

      // screenshot drifts inside its frame
      gsap.fromTo(
        img,
        { yPercent: -7, scale: 1.14 },
        { yPercent: 7, scale: 1.14, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } }
      )
      // big outlined index number moves faster than the card
      gsap.fromTo(
        num,
        { yPercent: 25 },
        { yPercent: -35, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } }
      )
    })

    // desktop: cards stack — the previous one shrinks and dims as the next slides over it
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        const tl = { trigger: next, start: 'top 90%', end: 'top 14%', scrub: true }
        gsap.to(card.querySelector('[data-project-inner]'), { scale: 0.92, ease: 'none', scrollTrigger: tl })
        gsap.to(card.querySelector('[data-project-dim]'), { opacity: 0.32, ease: 'none', scrollTrigger: tl })
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={scope} id="projects" className={sectionPad}>
      <SectionHeader
        index="04"
        label="Projects"
        parts={[{ text: 'Featured' }, { text: 'Projects', accent: true }]}
        description="Practical web applications designed and developed with clean structure, responsive styling, and modern tools. Click any card to view full details."
      />

      <div className="relative">
        {projectsData.map((project, idx) => {
          const reversed = idx % 2 === 1
          return (
            <div
              key={project.title}
              data-project
              className={`relative mb-6 sm:mb-10 lg:sticky lg:top-[11vh] ${idx === projectsData.length - 1 ? 'mb-0 sm:mb-0' : 'lg:mb-[16vh]'}`}
            >
              <div data-project-enter>
                <div
                  data-project-inner
                  className="relative origin-top overflow-hidden rounded-[1.75rem] border border-[#C08552]/50 bg-[#F5E9DC] p-3.5 shadow-[0_30px_60px_-30px_rgba(75,46,43,0.45)] sm:rounded-[2.25rem] sm:p-6 lg:p-8"
                >
                  <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* screenshot */}
                    <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                      <div
                        data-project-in
                        data-cursor="View"
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${project.title} details`}
                        onClick={() => setSelected(project)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelected(project)
                          }
                        }}
                        className="group relative flex aspect-[16/10] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[#C08552] bg-[#FFF8F0] shadow-inner sm:rounded-3xl"
                      >
                        <img
                          data-project-img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-contain p-2 will-change-transform"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[#4B2E2B]/0 transition-colors duration-500 group-hover:bg-[#4B2E2B]/10" />
                        <span
                          className={`${mono} absolute bottom-3 left-3 rounded-full bg-[#4B2E2B]/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#FFF8F0] uppercase sm:text-xs`}
                        >
                          {project.subtitle}
                        </span>
                      </div>
                    </div>

                    {/* details */}
                    <div className={`relative lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                      <span
                        data-project-num
                        aria-hidden="true"
                        className={`${serif} pointer-events-none absolute -top-8 right-0 text-[6rem] leading-none font-bold select-none sm:-top-12 sm:text-[9rem] ${outline(0.45)}`}
                      >
                        0{idx + 1}
                      </span>

                      <div data-project-in className={`${mono} relative mb-2 text-xs font-bold tracking-widest text-[#8C5A3C] uppercase`}>
                        Project / 0{idx + 1}
                      </div>
                      <h3 data-project-in className={`${serif} relative text-3xl leading-tight font-bold text-[#4B2E2B] sm:text-5xl`}>
                        {project.title}
                      </h3>
                      <p data-project-in className={`${heading} relative mt-1 text-sm font-semibold text-[#8C5A3C] sm:text-lg`}>
                        {project.subtitle}
                      </p>
                      <p data-project-in className={`${body} relative mt-3 line-clamp-3 text-[13px] leading-relaxed text-[#6E5034] sm:mt-4 sm:text-base`}>
                        {project.overview}
                      </p>

                      <div data-project-in className="relative mt-4 grid grid-cols-3 gap-2">
                        {project.stats.map((s) => (
                          <div key={s.label} className="rounded-xl border border-[#DEC4AD] bg-[#FFF8F0]/80 p-2 text-center">
                            <div className={`${heading} text-xs leading-tight font-bold text-[#8C5A3C] sm:text-sm`}>{s.stat}</div>
                            <div className={`${mono} mt-0.5 text-[8px] leading-tight font-semibold tracking-tight text-[#6E5034] uppercase sm:text-[10px]`}>
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div data-project-in className="relative mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span key={t} className={chip}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div data-project-in className="relative mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
                        <Magnetic strength={0.25}>
                          <button onClick={() => setSelected(project)} className={btnPrimary}>
                            <span>Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </Magnetic>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${mono} inline-flex items-center gap-1.5 rounded-full border border-[#C08552] bg-[#FFF8F0] px-4 py-2.5 text-xs font-semibold text-[#4B2E2B] transition-all hover:bg-[#4B2E2B] hover:text-[#FFF8F0] sm:text-sm`}
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* dimming veil used by the stacking effect */}
                  <div data-project-dim className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[#4B2E2B] opacity-0" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
