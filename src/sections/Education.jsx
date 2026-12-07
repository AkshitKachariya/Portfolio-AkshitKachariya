import { useRef, useState } from 'react'
import { GraduationCap, Award, Calendar, BookOpen, ChevronDown } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap, animateHeight } from '../lib/gsap'
import { heading, body, mono, card, chip, sectionPad } from '../lib/ui'
import SectionHeader from '../components/SectionHeader'
import CountUp from '../components/CountUp'

const educationData = [
  {
    period: '2023 – 2026',
    degree: 'Bachelor of Computer Applications (B.C.A.)',
    institution: 'VNSGU — Sutex Bank College of Computer Applications and Science',
    gradeName: 'CGPA',
    gradeValue: 8.58,
    gradeDecimals: 2,
    gradeSuffix: '',
    gradeLabel: 'First Class with Distinction',
    desc: 'I have completed my BCA with first class with distinction, specializing in web development. Skilled in HTML, CSS, JavaScript, React, and Node.js. I am eager to build dynamic and user-friendly websites.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Web Development'],
    type: 'Graduation',
  },
  {
    period: '2022 – 2023',
    degree: '12th Grade — Commerce Stream (GSHEB)',
    institution: 'I C Gandhi School',
    gradeName: 'Percentage',
    gradeValue: 84.4,
    gradeDecimals: 1,
    gradeSuffix: '%',
    gradeLabel: 'A2',
    desc: 'I have completed my 12th grade in Commerce with 84.40%. I am hardworking, eager to learn, and possess a strong foundation in business, accounting, and economics, aiming for professional growth.',
    skills: ['Business Studies', 'Accounting', 'Economics', 'Commerce'],
    type: 'Higher Secondary',
  },
]

export default function Education() {
  const [open, setOpen] = useState({ 0: false, 1: false })
  const panels = useRef([])

  const scope = useGsap(() => {
    // spine fill follows scroll
    gsap.fromTo(
      '[data-edu-spine]',
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: { trigger: '[data-edu-wrap]', start: 'top 70%', end: 'bottom 65%', scrub: 0.5 },
      }
    )

    gsap.utils.toArray('[data-edu-item]').forEach((item, i) => {
      const trig = { trigger: item, start: 'top 82%', once: true }
      gsap
        .timeline({ scrollTrigger: trig, defaults: { ease: 'power4.out' } })
        .from(item.querySelector('[data-edu-node]'), { scale: 0, rotate: -200, duration: 1, ease: 'back.out(2)' }, 0)
        .from(item.querySelector('[data-edu-tick]'), { scaleX: 0, transformOrigin: 'left center', duration: 0.6 }, 0.2)
        .fromTo(
          item.querySelector('[data-edu-card]'),
          { x: i % 2 ? 80 : -80, opacity: 0, rotate: i % 2 ? 2 : -2 },
          { x: 0, opacity: 1, rotate: 0, duration: 1.2 },
          0.1
        )
        .from(item.querySelectorAll('[data-edu-in]'), { y: 24, opacity: 0, duration: 0.8, stagger: 0.09 }, 0.4)
    })
  }, [])

  const toggle = (idx) => {
    const next = !open[idx]
    setOpen((p) => ({ ...p, [idx]: next }))
    animateHeight(panels.current[idx], next)
    if (next) {
      gsap.fromTo(
        panels.current[idx].querySelectorAll('[data-reveal]'),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08, delay: 0.15 }
      )
    }
  }

  return (
    <section ref={scope} id="education" className={sectionPad}>
      <SectionHeader
        index="05"
        label="Education"
        parts={[{ text: 'Academic' }, { text: 'Background', accent: true }]}
        description="My academic foundation and qualifications in computer applications and business studies."
      />

      <div data-edu-wrap className="relative space-y-6 pl-9 sm:space-y-10 sm:pl-16 lg:pl-20">
        <div aria-hidden="true" className="absolute top-5 bottom-5 left-3.5 w-[2px] bg-[#DEC4AD]/60 sm:left-6 lg:left-7" />
        <div
          data-edu-spine
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-3.5 w-[2px] bg-gradient-to-b from-[#8C5A3C] to-[#C08552] sm:left-6 lg:left-7"
        />

        {educationData.map((item, idx) => (
          <div key={item.degree} data-edu-item className="relative">
            <div
              data-edu-node
              className="absolute top-4 -left-9 z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FFF8F0] bg-[#8C5A3C] text-[#FFF8F0] shadow-md sm:top-6 sm:-left-16 sm:h-12 sm:w-12 sm:border-4 lg:-left-20 lg:h-14 lg:w-14"
            >
              {idx === 0 ? (
                <GraduationCap className="h-3.5 w-3.5 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
              ) : (
                <BookOpen className="h-3.5 w-3.5 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
              )}
            </div>
            <div
              data-edu-tick
              aria-hidden="true"
              className="absolute top-[2.1rem] -left-3 hidden h-[2px] w-3 bg-[#C08552] sm:block sm:top-[3rem] sm:-left-4 sm:w-4"
            />

            <div data-edu-card className={`${card} p-4 sm:p-9 lg:p-11`}>
              <div data-edu-in className="mb-3 flex flex-col justify-between gap-2 sm:mb-5 sm:flex-row sm:items-center">
                <span className={`${mono} w-fit rounded-full border border-[#8C5A3C]/30 bg-[#C08552]/30 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#6E5034] uppercase sm:text-xs`}>
                  {item.type}
                </span>
                {item.period && (
                  <div className={`${mono} flex items-center gap-1.5 rounded-full border border-[#C08552] bg-[#FFF8F0] px-3 py-1 text-[10px] font-medium text-[#6E5034] shadow-sm sm:text-sm`}>
                    <Calendar className="h-3 w-3 text-[#8C5A3C] sm:h-4 sm:w-4" />
                    <span>{item.period}</span>
                  </div>
                )}
              </div>

              <div data-edu-in className="mb-3 sm:mb-5">
                <h3 className={`${heading} text-lg leading-snug font-bold text-[#4B2E2B] sm:text-3xl lg:text-4xl`}>{item.degree}</h3>
                <p className={`${body} mt-1 text-xs font-semibold text-[#8C5A3C] sm:text-base lg:text-lg`}>{item.institution}</p>
              </div>

              <div data-edu-in className="mb-3 inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-[#C08552] bg-[#FFF8F0] px-3 py-2 shadow-sm">
                <Award className="h-4 w-4 shrink-0 text-[#8C5A3C] sm:h-5 sm:w-5" />
                <span className={`${heading} text-sm font-bold text-[#4B2E2B] sm:text-lg`}>
                  {item.gradeName}:{' '}
                  <CountUp to={item.gradeValue} decimals={item.gradeDecimals} suffix={item.gradeSuffix} />
                </span>
                <span className={`${mono} text-[10px] text-[#8C5A3C] sm:text-sm`}>
                  {item.gradeLabel.includes('(') ? item.gradeLabel : `(${item.gradeLabel})`}
                </span>
              </div>

              <div data-edu-in>
                <button
                  onClick={() => toggle(idx)}
                  aria-expanded={open[idx]}
                  className={`${mono} flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#DEC4AD] bg-[#FFF8F0] p-3 shadow-sm transition-all hover:border-[#8C5A3C] hover:bg-[#F5E9DC] sm:p-4`}
                >
                  <span className="text-[10px] font-bold tracking-wider text-[#8C5A3C] uppercase sm:text-xs">
                    {open[idx] ? 'Hide Overview & Skills' : 'View Overview & Skills'}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-[#8C5A3C] transition-transform duration-500 ${open[idx] ? 'rotate-180' : ''}`} />
                </button>

                <div ref={(el) => (panels.current[idx] = el)} className="h-0 overflow-hidden" aria-hidden={!open[idx]}>
                  <div className="mt-4 space-y-4 border-t border-[#DEC4AD] pt-4">
                    <p data-reveal className={`${body} text-[13px] leading-relaxed text-[#6E5034] sm:text-lg`}>
                      {item.desc}
                    </p>
                    <div data-reveal className="border-t border-[#DEC4AD]/60 pt-3">
                      <span className={`${mono} mb-2 block text-[10px] font-semibold tracking-wider text-[#8C5A3C] uppercase sm:text-sm`}>
                        Key Subjects &amp; Skills
                      </span>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {item.skills.map((skill) => (
                          <span key={skill} className={chip}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
