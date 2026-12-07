import { useRef, useState } from 'react'
import { Calendar, ChevronDown, CheckCircle2, Layers } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap, animateHeight } from '../lib/gsap'
import { serif, heading, body, mono, card, chip, sectionPad } from '../lib/ui'
import SectionHeader from '../components/SectionHeader'
import CountUp from '../components/CountUp'

const techUsed = ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Figma', 'Postman']

const highlights = [
  'Built real-world full-stack web applications from scratch',
  'Designed responsive UIs using Tailwind CSS and React',
  'Developed RESTful APIs with Node.js and Express.js',
  'Managed MongoDB databases and integrated with backend',
  'Conducted UI design in Figma and API testing with Postman',
]

export default function Experience() {
  const [expanded, setExpanded] = useState(false)
  const panel = useRef(null)

  const scope = useGsap((el) => {
    // timeline spine draws itself as you scroll through the card
    gsap.fromTo(
      '[data-spine]',
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: { trigger: '[data-exp]', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
      }
    )
    gsap.from('[data-node]', {
      scale: 0,
      duration: 0.8,
      ease: 'back.out(3)',
      scrollTrigger: { trigger: '[data-exp]', start: 'top 72%', once: true },
    })

    // card unveils with a clip-path wipe
    gsap.fromTo(
      '[data-exp-card]',
      { clipPath: 'inset(0 0 100% 0 round 28px)', y: 60 },
      {
        clipPath: 'inset(0 0 0% 0 round 28px)',
        y: 0,
        duration: 1.3,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: '[data-exp]', start: 'top 80%', once: true },
      }
    )
    gsap.from('[data-exp-in]', {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
      delay: 0.35,
      scrollTrigger: { trigger: '[data-exp]', start: 'top 80%', once: true },
    })
    gsap.from('[data-chip]', {
      scale: 0.5,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(2.2)',
      stagger: 0.045,
      scrollTrigger: { trigger: '[data-chips]', start: 'top 92%', once: true },
    })

    // card floats a little slower than the page
    gsap.to('[data-exp-float]', {
      y: -30,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
    })
  }, [])

  const toggle = () => {
    const next = !expanded
    setExpanded(next)
    animateHeight(panel.current, next)
    if (next) {
      gsap.fromTo(
        '[data-highlight]',
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.09, delay: 0.15 }
      )
    }
  }

  return (
    <section ref={scope} id="experience" className={sectionPad}>
      <SectionHeader
        index="03"
        label="Experience"
        parts={[{ text: 'Work' }, { text: 'Experience', accent: true }]}
      />

      <div data-exp className="relative ml-1 pl-4 sm:ml-4 sm:pl-10 lg:pl-12">
        {/* spine */}
        <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-[#DEC4AD]/60" />
        <div data-spine className="absolute top-0 bottom-0 left-0 w-[2px] bg-[#8C5A3C]" />
        <div
          data-node
          className="absolute top-8 -left-[6px] h-3.5 w-3.5 rounded-full border-[3px] border-[#FFF8F0] bg-[#8C5A3C] shadow-sm sm:-left-[7px] sm:h-4 sm:w-4 sm:border-4"
        />

        <div data-exp-float>
          <div data-exp-card className={`${card} p-4 sm:p-9 lg:p-11`}>
            <div className="flex flex-col justify-between gap-3 border-b border-[#DEC4AD] pb-4 sm:gap-4 sm:pb-6 md:flex-row md:items-center">
              <div data-exp-in>
                <div className="mb-2 flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className={`${mono} rounded-full border border-[#8C5A3C]/30 bg-[#C08552]/30 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#6E5034] uppercase sm:text-xs`}>
                    Internship
                  </span>
                  <span className={`${mono} flex items-center gap-1 text-[10px] font-semibold text-[#8C5A3C] sm:text-xs`}>
                    <Layers className="h-3 w-3 sm:h-4 sm:w-4" />
                    MERN Stack
                  </span>
                </div>
                <h3 className={`${heading} text-xl leading-snug font-bold text-[#4B2E2B] sm:text-3xl lg:text-4xl`}>
                  Full Stack Web Developer
                </h3>
                <p className={`${body} mt-1 text-sm font-bold text-[#8C5A3C] sm:text-lg lg:text-xl`}>La Minds IT Company</p>
              </div>

              <div data-exp-in className="flex items-center gap-3 self-start md:self-auto">
                <div className={`${serif} text-5xl leading-none font-bold text-[#8C5A3C] sm:text-7xl`}>
                  <CountUp to={5} />
                </div>
                <div className={`${mono} flex flex-col text-[10px] font-semibold tracking-wider text-[#6E5034] uppercase sm:text-sm`}>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3 text-[#8C5A3C] sm:h-4 sm:w-4" />
                    Months
                  </span>
                  <span>Internship</span>
                </div>
              </div>
            </div>

            <p data-exp-in className={`${body} my-4 text-[13px] leading-relaxed text-[#6E5034] sm:my-7 sm:text-lg`}>
              During my internship at <span className="font-semibold text-[#4B2E2B]">La Minds IT Company</span>, I worked
              on real-world full-stack web development projects using HTML, CSS, JavaScript, Tailwind CSS, React,
              Node.js, Express.js, and MongoDB. I also used tools like{' '}
              <span className="font-semibold text-[#4B2E2B]">Figma and Postman</span> for UI design and API testing.
            </p>

            <div data-exp-in className="mb-5 sm:mb-8">
              <button
                onClick={toggle}
                aria-expanded={expanded}
                className={`${mono} flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#DEC4AD] bg-[#FFF8F0] p-3 shadow-sm transition-all hover:border-[#8C5A3C] hover:bg-[#F5E9DC] sm:p-4`}
              >
                <span className="text-[10px] font-bold text-[#8C5A3C] sm:text-sm">KEY HIGHLIGHTS &amp; RESPONSIBILITIES</span>
                <ChevronDown className={`h-4 w-4 text-[#8C5A3C] transition-transform duration-500 sm:h-5 sm:w-5 ${expanded ? 'rotate-180' : ''}`} />
              </button>

              <div ref={panel} className="h-0 overflow-hidden" aria-hidden={!expanded}>
                <div className="space-y-2.5 pt-4 pl-1 sm:space-y-3 sm:pl-2">
                  {highlights.map((item) => (
                    <div key={item} data-highlight className={`${body} flex items-start gap-3 text-[13px] text-[#6E5034] sm:text-lg`}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A3C] sm:h-5 sm:w-5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div data-exp-in>
              <span className={`${mono} mb-2 block text-[10px] font-semibold tracking-widest text-[#8C5A3C] uppercase sm:mb-3 sm:text-sm`}>
                Tech Stack
              </span>
              <div data-chips className="flex flex-wrap gap-1.5 sm:gap-2.5">
                {techUsed.map((tech) => (
                  <span key={tech} data-chip className={chip}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
