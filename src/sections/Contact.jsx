import { useLayoutEffect, useRef, useState } from 'react'
import { Mail, MapPin, Send, CheckCircle2, Copy, Check, AlertCircle, ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { useGsap } from '../hooks/useGsap'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { EMAIL, CONTACT_SCRIPT_URL, emailHref, copyEmail } from '../lib/contact'
import { serif, heading, body, mono, sectionPad } from '../lib/ui'
import SectionHeader from '../components/SectionHeader'
import Magnetic from '../components/Magnetic'

const labelCls = `${mono} mb-1 block text-[11px] font-semibold tracking-wider text-[#C08552] uppercase sm:text-xs`
const inputCls =
  `${body} w-full border-b border-[#DEC4AD]/35 bg-transparent py-3 text-base text-[#FFF8F0] outline-none ` +
  'transition-colors duration-300 placeholder:text-[#DEC4AD]/45 focus:border-transparent'

function Field({ id, label, children }) {
  return (
    <div className="group/field relative">
      <label htmlFor={id} className={labelCls}>
        {label} <span className="text-[#C08552]">*</span>
      </label>
      {children}
      <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#C08552] transition-transform duration-500 ease-out group-focus-within/field:scale-x-100" />
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const successRef = useRef(null)
  const href = emailHref()

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const onCopy = () => {
    copyEmail()
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      })
      const json = await res.json()
      if (res.ok && json.success) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setErrorMsg(json.message || 'Something went wrong. Please try again or email directly.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Something went wrong. Please try again or email directly.')
      setStatus('error')
    }
  }

  // success state pops in
  useLayoutEffect(() => {
    if (status !== 'success' || prefersReducedMotion() || !successRef.current) return
    gsap.from(successRef.current.children, { y: 30, opacity: 0, scale: 0.9, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.1 })
  }, [status])

  const contactCards = [
    { icon: Mail, label: 'Email', value: EMAIL, href, copyable: true },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'akshit-kachariya', href: 'https://in.linkedin.com/in/akshit-kachariya-a2a9aa325' },
    { icon: GithubIcon, label: 'GitHub', value: 'AkshitKachariya', href: 'https://github.com/AkshitKachariya' },
    { icon: MapPin, label: 'Location', value: 'Surat, Gujarat — 395004', href: null },
  ]

  const scope = useGsap((el) => {
    // the dark finale grows into place as it enters the screen
    gsap.fromTo(
      '[data-finale]',
      { scale: 0.9, borderTopLeftRadius: 120, borderTopRightRadius: 120 },
      {
        scale: 1,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: 0.6 },
      }
    )

    gsap.from('[data-big-mail]', {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: { trigger: '[data-big-mail]', start: 'top 92%', once: true },
    })
    gsap.fromTo(
      '[data-big-mail-line]',
      { scaleX: 0 },
      { scaleX: 1, transformOrigin: 'left center', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: '[data-big-mail]', start: 'top 92%', once: true } }
    )
    gsap.from('[data-contact-card]', {
      x: -50,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: { trigger: '[data-contact-cards]', start: 'top 82%', once: true },
    })
    gsap.from('[data-form-in]', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.09,
      scrollTrigger: { trigger: '[data-form]', start: 'top 82%', once: true },
    })
  }, [])

  return (
    <div ref={scope} id="contact" className="relative z-10 mt-10 sm:mt-20">
      <div data-finale className="bg-[#4B2E2B] text-[#FFF8F0] shadow-[0_-30px_80px_-30px_rgba(75,46,43,0.6)]">
        <div className="lg:pl-16">
        <div className={sectionPad}>
          <SectionHeader
            dark
            index="06"
            label="Contact"
            parts={[{ text: 'Get In' }, { text: 'Touch', accent: true }]}
            description="Whether you have an opportunity, a project idea, or just want to say hello — my inbox is always open."
          />

          {/* huge clickable email */}
          <a
            data-big-mail
            data-cursor="Write"
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="group mb-12 block sm:mb-20"
          >
            <span className={`${mono} mb-3 flex items-center gap-2 text-xs tracking-widest text-[#C08552] uppercase`}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C08552] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C08552]" />
              </span>
              Open to opportunities
            </span>
            <span
              className={`${serif} flex items-end gap-3 text-[clamp(1.2rem,4.6vw,3.8rem)] leading-tight font-bold break-all text-[#FFF8F0] transition-colors duration-500 group-hover:text-[#C08552]`}
            >
              {EMAIL}
              <ArrowUpRight className="mb-1 h-6 w-6 shrink-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 sm:h-10 sm:w-10" />
            </span>
            <span data-big-mail-line className="mt-4 block h-[2px] w-full bg-[#C08552]/70" />
          </a>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* contact cards */}
            <div data-contact-cards className="space-y-3 sm:space-y-4 lg:col-span-5">
              {contactCards.map((item) => {
                const Icon = item.icon
                const inner = (
                  <>
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C08552] text-[#4B2E2B] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <div className="min-w-0">
                        <span className={`${mono} block text-[10px] font-bold tracking-wider text-[#C08552] uppercase sm:text-xs`}>{item.label}</span>
                        <span className={`${body} block text-sm leading-tight font-semibold break-all text-[#FFF8F0] sm:text-base`}>{item.value}</span>
                      </div>
                    </div>
                  </>
                )
                const base =
                  'group flex items-center justify-between gap-2 rounded-2xl border border-[#DEC4AD]/25 bg-[#FFF8F0]/5 p-3 sm:p-4 transition-all duration-500'
                return (
                  <div key={item.label} data-contact-card className="relative">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className={`${base} hover:border-[#C08552] hover:bg-[#FFF8F0]/10 ${item.copyable ? 'pr-14 sm:pr-16' : ''}`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={base}>{inner}</div>
                    )}
                    {item.copyable && (
                      <button
                        onClick={onCopy}
                        title="Copy email address"
                        aria-label="Copy email address"
                        className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-[#FFF8F0]/10 text-[#DEC4AD] transition-all hover:bg-[#C08552] hover:text-[#4B2E2B] sm:right-4"
                      >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            {/* form */}
            <div data-form className="lg:col-span-7">
              <h3 data-form-in className={`${serif} mb-5 text-2xl font-bold text-[#FFF8F0] sm:mb-8 sm:text-3xl`}>
                Send a Message
              </h3>

              {status === 'success' ? (
                <div ref={successRef} className="flex flex-col items-center py-10 text-center sm:py-16">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C08552] bg-[#C08552]/20 text-[#C08552]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className={`${serif} mb-2 text-2xl font-bold text-[#FFF8F0]`}>Message Sent Successfully!</h4>
                  <p className={`${body} mb-6 max-w-sm text-[#DEC4AD]`}>Thank you for reaching out. I&apos;ll get back to you soon.</p>
                  <button
                    onClick={() => setStatus(null)}
                    className={`${heading} cursor-pointer rounded-full border border-[#C08552] px-6 py-2.5 text-sm font-semibold text-[#FFF8F0] transition-all hover:bg-[#C08552] hover:text-[#4B2E2B] active:scale-95`}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-7">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7">
                    <div data-form-in>
                      <Field id="contact-name" label="Full Name">
                        <input id="contact-name" type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" required className={inputCls} />
                      </Field>
                    </div>
                    <div data-form-in>
                      <Field id="contact-email" label="Email Address">
                        <input id="contact-email" type="email" name="email" autoComplete="email" inputMode="email" value={form.email} onChange={handleChange} placeholder="name@example.com" required className={inputCls} />
                      </Field>
                    </div>
                  </div>

                  <div data-form-in>
                    <Field id="contact-subject" label="Subject">
                      <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Project inquiry, role, or collaboration" required className={inputCls} />
                    </Field>
                  </div>

                  <div data-form-in>
                    <Field id="contact-message" label="Message">
                      <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Share details about your project, timeline, or how we can work together..." required className={`${inputCls} resize-none`} />
                    </Field>
                  </div>

                  {status === 'error' && (
                    <div className={`${mono} flex items-center gap-2 rounded-lg border border-[#C08552]/60 bg-[#C08552]/10 p-3 text-xs text-[#FFF8F0]`}>
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#C08552]" />
                      <span>{errorMsg || 'Something went wrong. Please try again or email directly.'}</span>
                    </div>
                  )}

                  <div data-form-in>
                    <Magnetic strength={0.15} className="w-full">
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        data-cursor="Send"
                        className={`${heading} group relative flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#C08552] px-6 py-4 text-sm font-bold text-[#4B2E2B] transition-[background-color,scale] duration-300 hover:bg-[#FFF8F0] active:scale-[0.98] disabled:opacity-70 sm:text-lg`}
                      >
                        {status === 'sending' ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#4B2E2B]/30 border-t-[#4B2E2B]" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-5 sm:w-5" />
                          </>
                        )}
                      </button>
                    </Magnetic>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}
