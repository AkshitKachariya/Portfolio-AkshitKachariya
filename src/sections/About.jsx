import { useState } from 'react'
import { User, Copy, Check, Mail } from 'lucide-react'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../lib/gsap'
import { EMAIL, emailHref, copyEmail } from '../lib/contact'
import { serif, heading, body, mono, card, sectionPad } from '../lib/ui'
import SectionHeader from '../components/SectionHeader'
import SplitText from '../components/SplitText'
import Tilt from '../components/Tilt'

const statement =
  'I build modern, responsive and user-friendly web applications — from polished React interfaces to Node.js & MongoDB backends — with clean code and thoughtful design.'
const accents = ['React', 'interfaces', 'Node.js', 'MongoDB', 'backends', 'clean', 'code']

const facts = [
  ['Name', 'Akshit Kachariya'],
  ['Role', 'Full Stack Web Developer'],
  ['Location', 'Surat, Gujarat, India'],
  ['Degree', 'B.C.A. (Distinction, 8.58 CGPA)'],
  ['Core Tech', 'React, Node, Express, MongoDB'],
]

export default function About() {
  const [copied, setCopied] = useState(false)
  const href = emailHref()

  const onCopy = () => {
    copyEmail()
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const scope = useGsap(() => {
    // 1) statement lights up word by word while you scroll
    gsap.fromTo(
      '[data-word]',
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-statement]', start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
      }
    )

    // 3) bento cards fly in from opposite sides, then drift at different speeds
    gsap.from('[data-card-left]', {
      x: -90,
      rotate: -2.5,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: { trigger: '[data-bento]', start: 'top 82%', once: true },
    })
    gsap.from('[data-card-right]', {
      x: 90,
      rotate: 2.5,
      opacity: 0,
      duration: 1.2,
      delay: 0.15,
      ease: 'power4.out',
      scrollTrigger: { trigger: '[data-bento]', start: 'top 82%', once: true },
    })
    gsap.from('[data-fact]', {
      x: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '[data-card-right]', start: 'top 70%', once: true },
    })
    gsap.to('[data-drift]', {
      y: -50,
      ease: 'none',
      scrollTrigger: { trigger: '[data-bento]', start: 'top bottom', end: 'bottom top', scrub: 1 },
    })
  }, [])

  return (
    <section ref={scope} id="about" className={sectionPad}>
      <SectionHeader
        index="01"
        label="About Me"
        parts={[
          { text: 'Dedicated to Crafting' },
          { text: 'Clean & Purposeful', accent: true },
          { text: 'Web Experiences' },
        ]}
      />

      {/* scroll-lit statement */}
      <p
        data-statement
        className={`${serif} mb-14 max-w-5xl text-[1.65rem] leading-[1.35] font-semibold tracking-tight text-[#4B2E2B] sm:mb-20 sm:text-4xl lg:text-5xl`}
      >
        <SplitText text={statement} by="word" accents={accents} accentClass="text-[#8C5A3C] italic" />
      </p>

      {/* Bento */}
      <div data-bento className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-12">
        <div data-card-left className="md:col-span-7">
          <Tilt max={3} scale={1.01} innerClassName={`${card} flex flex-col justify-between p-5 sm:p-9`}>
            <div>
              <div className="mb-4 flex items-center gap-2.5 text-[#8C5A3C] sm:mb-6">
                <User className="h-5 w-5 sm:h-6 sm:w-6" />
                <h3 className={`${heading} text-lg font-bold text-[#4B2E2B] sm:text-2xl`}>Background &amp; Vision</h3>
              </div>

              <div className={`${body} space-y-3 text-[13px] leading-relaxed text-[#6E5034] sm:space-y-5 sm:text-base lg:text-lg`}>
                <p>
                  I&apos;m an aspiring{' '}
                  <span className="font-bold text-[#4B2E2B] underline decoration-[#C08552] decoration-2 underline-offset-4">
                    Full Stack Web Developer
                  </span>{' '}
                  with a strong interest in building modern, responsive, and user-friendly web applications. I have
                  hands-on experience with frontend technologies like HTML, CSS, Bootstrap, Tailwind CSS, JavaScript,
                  and ReactJS, along with backend knowledge of NodeJS and ExpressJS.
                </p>
                <p>
                  I&apos;m also familiar with databases such as{' '}
                  <span className="font-bold text-[#4B2E2B]">MongoDB</span>, and tools like GitHub, Postman,
                  and Figma. I enjoy learning new technologies, improving my problem-solving skills, and turning ideas
                  into practical digital solutions.
                </p>
                <p>
                  As a developer, I&apos;m continuously growing my skills and exploring better ways to create{' '}
                  <span className="font-bold text-[#8C5A3C]">clean, efficient, and visually appealing</span> web
                  experiences.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#DEC4AD] pt-4 sm:mt-8 sm:flex-row sm:items-center sm:pt-5">
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`${mono} flex min-w-0 items-center gap-1.5 text-xs font-bold text-[#8C5A3C] hover:underline sm:text-sm`}
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="break-all sm:break-normal">{EMAIL}</span>
              </a>

              <button
                onClick={onCopy}
                className={`${mono} inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#C08552] bg-[#FFF8F0] px-4 py-2 text-xs font-semibold text-[#4B2E2B] shadow-sm transition-all hover:bg-[#8C5A3C] hover:text-[#FFF8F0] active:scale-95 sm:w-auto sm:text-sm`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </Tilt>
        </div>

        <div data-card-right className="md:col-span-5">
          <div data-drift className="h-full">
            <Tilt max={4} scale={1.015} innerClassName={`${card} flex flex-col justify-between p-5 sm:p-9`}>
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#DEC4AD] pb-4 sm:mb-5 sm:pb-5">
                  <span className={`${serif} text-lg font-bold text-[#4B2E2B] sm:text-2xl`}>Quick Facts</span>
                  <span className={`${mono} text-[10px] font-bold tracking-wider text-[#8C5A3C] uppercase sm:text-sm`}>
                    Developer Profile
                  </span>
                </div>

                <div className={`${body} text-xs sm:text-sm lg:text-base`}>
                  {facts.map(([k, v], i) => (
                    <div
                      key={k}
                      data-fact
                      className={`flex justify-between gap-3 py-2 sm:py-3 ${i < facts.length - 1 ? 'border-b border-[#DEC4AD]/60' : ''}`}
                    >
                      <span className={`${mono} shrink-0 text-[11px] font-semibold text-[#8C5A3C] sm:text-sm`}>{k}</span>
                      <span className="text-right font-bold text-[#4B2E2B]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${mono} mt-5 border-t border-[#DEC4AD] pt-4 text-center text-[11px] font-bold tracking-wide text-[#8C5A3C] sm:mt-7 sm:text-sm`}>
                Clean Architecture &bull; Thoughtful UX
              </div>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  )
}
