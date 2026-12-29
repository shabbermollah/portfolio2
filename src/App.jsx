import { useEffect, useRef, useState } from 'react'
import { T, PROJECTS } from './i18n.js'

const LINKEDIN = 'https://www.linkedin.com/in/shabbermollah'
const GITHUB = 'https://github.com/shabbermollah'
const EMAIL = 'mdshabbermollah@gmail.com'
const CV = '/Shabber-Mollah-CV.pdf'
const WHATSAPP = 'https://wa.me/8801911804784'
const FACEBOOK = 'https://www.facebook.com/shabber.mollah'
const INSTAGRAM = 'https://www.instagram.com/justt_shabber'
const THREADS = 'https://www.threads.net/@justt_shabber'
const NAV = ['projects', 'skills', 'about', 'education', 'experience', 'writing', 'diary', 'contact']

const ICONS = {
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
  server: 'M4 4h16v7H4zM4 13h16v7H4zM7 7.5h.01M7 16.5h.01',
  tool: 'M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
  check: 'M20 6L9 17l-5-5',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  flag: 'M5 21V4h11l-2 4 2 4H5',
  download: 'M12 3v12M6 11l6 6 6-6M4 21h16',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
}
function Icon({ name, size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

/* Animated >SM_ terminal logo, recolored forest green:
   deep-green tile, mint prompt + cursor, white SM. Draw-in + cursor blink (CSS). */
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="logo-mark shrink-0" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#14532d" stroke="#1e5631" strokeWidth="2" />
      <path className="logo-draw logo-prompt" pathLength="100" d="M8 24 L14.5 31 L8 38" fill="none" stroke="#8fe3b0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(18.5 18)"><path className="logo-draw logo-s" pathLength="100" d="M17 5 C15 1.5 7 1 5 4.5 C3 8 7 10 11 11.5 C15 13 18 15 17 19 C16 23 8 23.5 5 19.5" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g transform="translate(39.5 18)"><path className="logo-draw logo-m" pathLength="100" d="M2 23 V2 L10 12 L18 2 V23" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      <path className="logo-cursor" d="M41 50 H56" fill="none" stroke="#8fe3b0" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  // Reduced motion / no IntersectionObserver: always visible, never animated.
  const [alwaysVisible] = useState(() =>
    typeof window !== 'undefined' &&
    (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches))
  const [visible, setVisible] = useState(alwaysVisible)
  useEffect(() => {
    const el = ref.current
    if (!el || alwaysVisible) return
    // One-shot: animate in once when the element enters the viewport,
    // then stay visible (no reverse/replay on scroll).
    let observer = null
    const observe = () => {
      observer = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setVisible(true); observer.disconnect() }
      }, { threshold: 0.08 })
      observer.observe(el)
    }
    observe()
    // The first-visit tour scrolls down to Contact, which would burn the
    // one-shot animations on the way. When the tour ends (back at top),
    // elements below the fold reset to hidden and re-observe, so they
    // animate fresh when the visitor scrolls to them naturally.
    const onTourEnded = () => {
      if (el.getBoundingClientRect().top >= window.innerHeight) {
        setVisible(false)
        observer.disconnect()
        observe()
      }
    }
    window.addEventListener('portfolio-tour-ended', onTourEnded)
    return () => {
      observer.disconnect()
      window.removeEventListener('portfolio-tour-ended', onTourEnded)
    }
  }, [alwaysVisible])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out ${visible ? 'is-visible translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
      {children}
    </div>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (el.scrollTop / total) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div aria-hidden="true" className="fixed left-0 top-0 z-[60] h-[3px] w-full">
      <div className="h-full transition-[width] duration-100" style={{ width: `${progress}%`, background: 'var(--acc-solid)' }} />
    </div>
  )
}

function SectionHeading({ eyebrow, title, sub }) {
  return (
    <Reveal>
      <p className="ed-eyebrow">{eyebrow}</p>
      <h2 className="ed-h2">{title}</h2>
      {sub ? <p className="ed-sub">{sub}</p> : <div className="mb-10" />}
    </Reveal>
  )
}

function Tags({ items, className = 'mt-4' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((tag) => <span key={tag} className="ed-tag">{tag}</span>)}
    </div>
  )
}

const SOCIALS = [
  { label: 'GitHub', href: GITHUB, path: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 1.11.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2z' },
  { label: 'LinkedIn', href: LINKEDIN, text: 'in' },
  { label: 'Facebook', href: FACEBOOK, path: 'M13.5 21.9v-7.4h2.5l.4-2.9h-2.9V9.7c0-.8.2-1.4 1.5-1.4h1.5V5.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2H7.8v2.9h2.5v7.4a10 10 0 0 0 3.2 0z' },
  { label: 'Instagram', href: INSTAGRAM, instagram: true },
]
function SocialButtons() {
  return (
    <div className="flex flex-wrap gap-2.5">
      {SOCIALS.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="ed-soc">
          {s.instagram ? (
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none" /></svg>
          ) : s.text ? (
            <span className="font-serif text-[15px] font-semibold" aria-hidden="true">{s.text}</span>
          ) : (
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
          )}
        </a>
      ))}
    </div>
  )
}

/* Fake browser-window preview panel (approved concept) — no screenshots on cards */
function ProjectPreview({ p }) {
  return (
    <div className="mb-5 rounded-xl border p-4" style={{ borderColor: 'var(--line)', background: 'var(--panel2)' }} aria-hidden="true">
      <div className="mb-4 flex items-center gap-1.5 border-b pb-3" style={{ borderColor: 'var(--line)' }}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[9px] w-[9px] rounded-full" style={{ background: 'var(--mut)', opacity: 0.55 }} />
        ))}
        <span className="ml-2 truncate font-mono text-[11.5px]" style={{ color: 'var(--mut)' }}>{p.url}</span>
      </div>
      <p className="ed-mono">{p.category}</p>
      <div className="my-3.5 grid grid-cols-3 gap-2.5">
        {p.ministats.map(([value, label]) => (
          <div key={label} className="rounded-lg border p-2.5" style={{ borderColor: 'var(--line)' }}>
            <b className="block font-mono text-[13px]" style={{ color: 'var(--ink)' }}>{value}</b>
            <span className="text-[10.5px]" style={{ color: 'var(--mut)' }}>{label}</span>
          </div>
        ))}
      </div>
      <p className="m-0 text-[13.5px] leading-[1.9]" style={{ color: 'var(--mut)' }}>
        {p.dash.map((line) => <span key={line} className="block">— {line}</span>)}
      </p>
    </div>
  )
}

const BHAI_BON_SCREENS = [
  '/projects/bhai-bon-electronics.png',
  '/projects/bhai-bon-furniture.png',
  '/projects/bhai-bon-entry-form.png',
]
function CaseStudyModal({ project, t, lang, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  useEffect(() => {
    if (!project) return
    const opener = document.activeElement
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (opener && typeof opener.focus === 'function') opener.focus()
    }
  }, [project, onClose])
  if (!project) return null
  const p = project[lang]
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
      style={{ background: 'rgba(4,10,6,0.72)' }}
      onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="case-study-title">
      <div ref={panelRef}
        className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl border sm:rounded-2xl"
        style={{ background: 'var(--bg)', borderColor: 'var(--line)', color: 'var(--ink)' }}
        onClick={(e) => e.stopPropagation()}>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="ed-mono">{p.date} · {p.status}</p>
              <h3 id="case-study-title" className="mt-2 font-serif text-[27px] font-medium leading-snug">{p.title}</h3>
            </div>
            <button ref={closeRef} onClick={onClose} aria-label={t.close}
              className="ed-btn2 h-11 w-11 shrink-0 !p-0 text-lg">✕</button>
          </div>
          <div className="mt-6">
            {project.visual === 'shop' ? (
              <figure className="m-0">
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {BHAI_BON_SCREENS.map((src) => (
                    <img key={src} src={src} alt={t.appScreenAlt} loading="lazy" decoding="async" width={780} height={1688}
                      className="aspect-[9/16] w-full rounded-xl border object-cover object-top" style={{ borderColor: 'var(--line)' }} />
                  ))}
                </div>
                <figcaption className="mt-3 text-center text-xs font-semibold" style={{ color: 'var(--mut)' }}>{t.appScreens}</figcaption>
              </figure>
            ) : (
              <ProjectPreview p={p} />
            )}
          </div>
          {[[t.problem, p.problem], [t.built, p.built]].map(([h, text]) => (
            <div key={h} className="mt-7 first:mt-2">
              <p className="ed-mono">{h}</p>
              <p className="mt-2.5 text-[15px] leading-relaxed" style={{ color: 'var(--mut)' }}>{text}</p>
            </div>
          ))}
          <p className="ed-mono mt-7">{t.features}</p>
          <ul className="ed-dash !mt-2.5">
            {p.features.map((f) => <li key={f}>— {f}</li>)}
          </ul>
          <Tags items={project.tags} className="mt-6" />
        </div>
      </div>
    </div>
  )
}

function ContactForm({ t }) {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '', company: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | fallback | error
  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value })
  const waLink = `${WHATSAPP}?text=${encodeURIComponent(`Hello Shabber, I'm ${fields.name}.\nSubject: ${fields.subject}\n\n${fields.message}\n\n— ${fields.email}`)}`

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) setStatus('success')
      else if (data.code === 'not_configured' || data.code === 'send_failed') setStatus('fallback')
      else setStatus('error')
    } catch {
      setStatus('fallback')
    }
  }

  if (status === 'success') {
    return (
      <div className="ed-card p-10 text-center" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
          style={{ background: 'var(--acc-solid)', color: 'var(--on-acc)' }}>
          <Icon name="check" size={26} />
        </span>
        <p className="mt-5 text-base font-semibold" style={{ color: 'var(--ink)' }}>{t.form.success}</p>
      </div>
    )
  }
  return (
    <form data-tour="contact-form" onSubmit={submit} aria-busy={status === 'sending'} className="text-left">
      <div className="grid gap-x-5 sm:grid-cols-2">
        <div className="mb-5">
          <label htmlFor="cf-name" className="ed-label">{t.form.name} <span aria-hidden="true">*</span></label>
          <input id="cf-name" required aria-required="true" maxLength={100} value={fields.name} onChange={set('name')}
            placeholder={t.form.namePlaceholder} className="ed-input" autoComplete="name"
            aria-describedby={status === 'error' ? 'cf-error' : undefined} />
        </div>
        <div className="mb-5">
          <label htmlFor="cf-email" className="ed-label">{t.form.email} <span aria-hidden="true">*</span></label>
          <input id="cf-email" type="email" required aria-required="true" maxLength={254} value={fields.email} onChange={set('email')}
            placeholder={t.form.emailPlaceholder} className="ed-input" autoComplete="email" aria-describedby="cf-email-help" />
          <p id="cf-email-help" className="mt-1.5 text-[12.5px]" style={{ color: 'var(--mut)' }}>{t.form.emailHelp}</p>
        </div>
      </div>
      <div className="mb-5">
        <label htmlFor="cf-subject" className="ed-label">{t.form.subject} <span aria-hidden="true">*</span></label>
        <input id="cf-subject" required aria-required="true" maxLength={150} value={fields.subject} onChange={set('subject')}
          placeholder={t.form.subjectPlaceholder} className="ed-input" autoComplete="off" />
      </div>
      <div className="mb-5">
        <label htmlFor="cf-message" className="ed-label">{t.form.message} <span aria-hidden="true">*</span></label>
        <textarea id="cf-message" required aria-required="true" rows={6} maxLength={5000} value={fields.message} onChange={set('message')}
          placeholder={t.form.messagePlaceholder} className="ed-input resize-y" />
      </div>
      {/* honeypot — hidden from real visitors */}
      <input type="text" name="company" value={fields.company} onChange={set('company')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={status === 'sending'} className="ed-btn w-full !py-4">
        {status === 'sending' ? t.form.sending : <>{t.form.send} <Icon name="send" size={16} /></>}
      </button>
      {status === 'fallback' && (
        <div className="mt-5 rounded-xl border p-4" style={{ borderColor: 'var(--line)', background: 'var(--chip)' }} role="status">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>{t.form.fallback}</p>
          <a href={waLink} target="_blank" rel="noreferrer" className="ed-btn mt-3">{t.form.sendWhatsApp}</a>
        </div>
      )}
      {status === 'error' && <p id="cf-error" className="mt-5 text-sm font-bold" style={{ color: 'var(--acc)' }} role="alert">{t.form.error}</p>}
    </form>
  )
}

/* ---- First-visit coach-mark tour: theme + language toggles, form, socials ----
   Shown on first visit, then again only after 48 hours.
   Timestamp is written as soon as the tour is displayed, so a reload
   (even mid-tour or after skipping) does not show it again. */
const TOUR_KEY = 'portfolio-tour-seen-at'
const TOUR_RESHOW_MS = 48 * 60 * 60 * 1000
const TOUR_STEPS = [
  {
    target: 'theme',
    titleEn: 'Dark / light mode',
    titleBn: 'ডার্ক / লাইট মোড',
    bodyEn: 'Tap this button to switch between dark and light mode.',
    bodyBn: 'এই বোতামে চাপ দিলে ডার্ক আর লাইট মোড বদলাতে পারবেন।',
  },
  {
    target: 'lang',
    titleEn: 'Bangla / English',
    titleBn: 'বাংলা / English',
    bodyEn: 'Tap this button to read the whole site in Bangla or English.',
    bodyBn: 'এই বোতামে চাপ দিলে পুরো সাইট বাংলা বা English-এ পড়তে পারবেন।',
  },
  {
    target: 'contact-form',
    titleEn: 'Send me an email',
    titleBn: 'ইমেইল পাঠান',
    bodyEn: 'You can send me an email right from here — just fill in this form.',
    bodyBn: 'এখান থেকে আমাকে ইমেইল পাঠাতে পারবেন — শুধু এই ফর্মটা পূরণ করুন।',
  },
  {
    target: 'social',
    titleEn: 'Find me on social media',
    titleBn: 'সোশ্যাল মিডিয়ায় আমি',
    bodyEn: 'My Facebook, Instagram and Threads links are here — come say hello.',
    bodyBn: 'আমার Facebook, Instagram আর Threads লিংক এখানে আছে — এসে হাই বলুন।',
  },
]

function CoachTour({ step, rect, onNext, onBack, onClose }) {
  const nextRef = useRef(null)
  useEffect(() => { nextRef.current?.focus() }, [step])
  if (step === null || !rect) return null
  const info = TOUR_STEPS[step]
  const last = step === TOUR_STEPS.length - 1
  const vw = window.innerWidth
  const vh = window.innerHeight
  const cardW = Math.min(320, vw - 24)
  const cardH = 352
  // below target if it fits, above if that fits, else pinned to viewport bottom
  const placement = rect.bottom + 18 + cardH < vh ? 'below'
    : rect.top - 18 - cardH > 72 ? 'above' : 'bottom'
  const cardLeft = placement === 'bottom'
    ? (vw - cardW) / 2
    : Math.min(Math.max(rect.left + rect.width / 2 - cardW / 2, 12), vw - cardW - 12)
  const cardTop = placement === 'below' ? rect.bottom + 18
    : placement === 'above' ? rect.top - 18 - cardH : vh - cardH - 16
  const arrowLeft = Math.min(Math.max(rect.left + rect.width / 2 - cardLeft - 7, 18), cardW - 32)
  return (
    <div className="fixed inset-0 z-[75]" role="dialog" aria-modal="false"
      aria-label={`Site tour, step ${step + 1} of ${TOUR_STEPS.length}: ${info.titleEn}`}>
      {/* click anywhere outside the card to skip */}
      <button type="button" aria-label="Skip tour · ট্যুর বাদ দিন" onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default" tabIndex={-1} />
      {/* spotlight ring around the real toggle; huge shadow dims the rest */}
      <div aria-hidden="true" className="tour-ring pointer-events-none absolute"
        style={{
          left: rect.left - 6, top: rect.top - 6,
          width: rect.width + 12, height: rect.height + 12,
          borderRadius: rect.height > 100 ? 20 : 9999,
          transition: rect.height > 100 ? 'none' : undefined,
        }} />
      <div className="tour-card absolute rounded-2xl border p-5 text-left"
        style={{ left: cardLeft, top: cardTop, width: cardW, background: 'var(--panel)', borderColor: 'var(--line)', color: 'var(--ink)' }}>
        {placement !== 'bottom' && (
          <span aria-hidden="true" className={`absolute h-3.5 w-3.5 rotate-45 ${placement === 'below' ? '-top-[7px] border-l border-t' : '-bottom-[7px] border-b border-r'}`}
            style={{ left: arrowLeft, background: 'var(--panel)', borderColor: 'var(--line)' }} />
        )}
        <div aria-live="polite">
          <p className="ed-mono">{step + 1} / {TOUR_STEPS.length}</p>
          <h2 className="mt-1.5 font-serif text-lg font-medium">
            {info.titleEn} <span style={{ color: 'var(--acc)' }}>· {info.titleBn}</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--mut)' }}>{info.bodyEn}</p>
          <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--mut)' }}>{info.bodyBn}</p>
        </div>
        <div className="mt-4 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              {TOUR_STEPS.map((_, i) => (
                <span key={i} className="h-2 rounded-full transition-all"
                  style={{ width: i === step ? 24 : 8, background: i === step ? 'var(--acc-solid)' : 'var(--line)' }} />
              ))}
            </div>
            {!last && (
              <button type="button" onClick={onClose}
                className="-mr-2 min-h-11 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-bold transition-colors"
                style={{ color: 'var(--mut)' }}>
                Skip · বাদ দিন
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {step > 0 ? (
              <button type="button" onClick={onBack}
                className="-ml-2 min-h-11 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-bold transition-colors"
                style={{ color: 'var(--mut)' }}>
                Back · পিছনে
              </button>
            ) : <span aria-hidden="true" />}
            <button type="button" ref={nextRef} onClick={last ? onClose : onNext}
              className="ed-btn min-h-11 whitespace-nowrap !px-4 !py-2">
              {last ? 'Got it · বুঝেছি' : 'Next · পরবর্তী'}
            </button>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close tour · ট্যুর বন্ধ করুন"
          className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full transition-colors"
          style={{ color: 'var(--mut)' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio-lang') === 'bn' ? 'bn' : 'en')
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') !== 'light')
  const [openProject, setOpenProject] = useState(null)
  const [copied, setCopied] = useState(false)
  const [active, setActive] = useState('home')
  const [showTop, setShowTop] = useState(false)
  const [tourStep, setTourStep] = useState(null)
  const [tourRect, setTourRect] = useState(null)
  const [openStory, setOpenStory] = useState(null)
  const themeBtnRef = useRef(null)
  const langBtnRef = useRef(null)
  const t = T[lang]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [menuOpen])
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('portfolio-lang', lang)
  }, [lang])
  useEffect(() => {
    const o = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-38% 0px -55% 0px' }
    )
    ;['home', ...NAV].forEach((k) => { const el = document.getElementById(k); if (el) o.observe(el) })
    const onScroll = () => setShowTop(window.scrollY > 700)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { o.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  const closeTour = () => {
    setTourStep(null)
    // Owner's preference: after the tutorial, the site returns to dark mode
    // and English (persisted by the effects; no-op if already set).
    setDark(true)
    setLang('en')
    // Tell Reveal elements the tour is over so below-fold ones reset and
    // animate fresh later — but only once back at the top, otherwise the
    // smooth scroll back up would re-trigger them on the way past.
    const announceEnd = () => window.dispatchEvent(new CustomEvent('portfolio-tour-ended'))
    if (window.scrollY > 4) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      if (reduced) { requestAnimationFrame(announceEnd); return }
      const started = Date.now()
      const waitForTop = setInterval(() => {
        if (window.scrollY <= 4 || Date.now() - started > 2500) {
          clearInterval(waitForTop)
          announceEnd()
        }
      }, 80)
    } else {
      announceEnd()
    }
  }
  /* first-visit tour: show if never seen or last seen 48h+ ago */
  useEffect(() => {
    let seenAt = 0
    try { seenAt = Number(localStorage.getItem(TOUR_KEY)) || 0 } catch { seenAt = 0 }
    if (Date.now() - seenAt < TOUR_RESHOW_MS) return
    const timer = setTimeout(() => {
      if (!themeBtnRef.current || !langBtnRef.current) return // fail silently
      try { localStorage.setItem(TOUR_KEY, String(Date.now())) } catch { /* private mode */ }
      setTourStep(0)
    }, 800)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (tourStep === null) return
    const target = document.querySelector(`[data-tour="${TOUR_STEPS[tourStep].target}"]`)
    if (!target) { requestAnimationFrame(() => setTourStep(null)); return }
    const measure = () => setTourRect(target.getBoundingClientRect())
    // bring the target into view: header steps back to top, contact steps scroll down
    const r = target.getBoundingClientRect()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (tourStep < 2) {
      if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    } else if (r.top < 96 || r.bottom > window.innerHeight - 8) {
      const center = TOUR_STEPS[tourStep].target === 'social'
      const y = window.scrollY + r.top - (center ? Math.max(96, (window.innerHeight - r.height) / 2 - 60) : 96)
      window.scrollTo({ top: Math.max(0, y), behavior: reduced ? 'auto' : 'smooth' })
    }
    measure()
    const settle = setTimeout(measure, 650)
    const onKey = (e) => { if (e.key === 'Escape') closeTour() }
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(settle)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourStep])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL) }
    catch {
      const ta = document.createElement('textarea'); ta.value = EMAIL; document.body.appendChild(ta); ta.select()
      document.execCommand('copy'); ta.remove()
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const langBtn = (
    <button ref={langBtnRef} data-tour="lang" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
      aria-label={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
      className="ed-btn2 h-11 min-w-11 !px-3">
      {lang === 'en' ? 'বাং' : 'EN'}
    </button>
  )
  const themeBtn = (
    <button ref={themeBtnRef} data-tour="theme" onClick={() => setDark(!dark)}
      aria-label={dark ? 'Light mode' : 'Dark mode'} aria-pressed={dark}
      className="ed-btn2 h-11 w-11 !p-0" style={{ color: 'var(--acc)' }}>
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" /></svg>
      )}
    </button>
  )

  return (
    <div className="min-h-screen font-body antialiased" style={{ background: 'var(--bg)', color: 'var(--ink)' }}>
      <a href="#main" className="ed-btn sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80]">{t.skipToContent}</a>
      <ScrollProgress />
      <header className="sticky top-0 z-50 border-b" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
        <div className="ed-wrap flex h-16 items-center gap-3 sm:gap-4">
          <a href="#home" className="mr-auto flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Shabber Mollah — home">
            <LogoMark size={40} />
            <span className="hidden font-serif text-xl min-[420px]:block">Shabber Mollah</span>
          </a>
          <nav className="hidden items-center gap-5 text-[13.5px] xl:flex" aria-label={t.quickLinks}>
            {NAV.map((k) => (
              <a key={k} href={`#${k}`} aria-current={active === k ? 'true' : undefined}
                className="inline-flex min-h-11 items-center border-b-2 px-0.5 py-1 transition-colors"
                style={{
                  color: active === k ? 'var(--acc)' : 'var(--mut)',
                  borderColor: active === k ? 'var(--acc)' : 'transparent',
                  fontWeight: active === k ? 600 : 400,
                }}>
                {t.nav[k]}
              </a>
            ))}
          </nav>
          <a href={CV} download className="ed-btn2 hidden !min-h-11 !px-4 md:inline-flex">
            <Icon name="download" size={15} /> {t.resume}
          </a>
          {langBtn}{themeBtn}
          <button className="ed-btn2 h-11 w-11 !p-0 xl:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="border-t px-5 py-3 text-sm xl:hidden" style={{ borderColor: 'var(--line)', background: 'var(--bg)' }} aria-label={t.quickLinks}>
            {NAV.map((k) => (
              <a key={k} href={`#${k}`} onClick={() => setMenuOpen(false)}
                aria-current={active === k ? 'true' : undefined}
                className="flex min-h-12 items-center border-b px-2 py-3 last:border-b-0"
                style={{ color: active === k ? 'var(--acc)' : 'var(--ink)', borderColor: 'var(--line)', fontWeight: active === k ? 600 : 400 }}>
                {t.nav[k]}
              </a>
            ))}
            <a href={CV} download className="ed-btn2 my-3 w-full"><Icon name="download" size={15} /> {t.downloadCv}</a>
          </nav>
        )}
      </header>
      <CoachTour step={tourStep} rect={tourStep === null ? null : tourRect}
        onNext={() => setTourStep((v) => (v === null ? null : Math.min(v + 1, TOUR_STEPS.length - 1)))}
        onBack={() => setTourStep((v) => (v === null ? null : Math.max(v - 1, 0)))}
        onClose={closeTour} />

      <main id="main" tabIndex={-1}>
        {/* HERO */}
        <section id="home">
          <div className="ed-wrap grid items-start gap-11 pb-16 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-11 lg:pt-16">
            <Reveal>
              <p className="flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[13px] leading-snug"
                style={{ borderColor: 'var(--line)', background: 'var(--chip)', color: 'var(--ink)' }}>
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: 'var(--acc)' }} aria-hidden="true" />
                {t.heroPill}
              </p>
              <h1 className="mt-7 font-serif text-[44px] font-medium leading-[1.04] tracking-[-0.01em] sm:text-6xl lg:text-[64px]">
                Shabber Mollah
              </h1>
              <p className="mt-2 font-serif text-2xl italic leading-snug sm:text-[30px]" style={{ color: 'var(--acc)' }}>
                {t.heroRole}
              </p>
              <p className="mt-5 max-w-[560px] text-base leading-[1.65]" style={{ color: 'var(--mut)' }}>{t.heroLine}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={CV} download className="ed-btn"><Icon name="download" size={16} /> {t.downloadCv}</a>
                <a href="#projects" className="ed-btn2">{t.viewProjects}</a>
                <a href="#contact" className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-semibold" style={{ color: 'var(--acc)' }}>
                  {t.getInTouch} <Icon name="arrow" size={15} />
                </a>
              </div>
              <div className="mt-6"><SocialButtons /></div>
            </Reveal>
            <Reveal delay={150}>
              <aside className="ed-card">
                <p className="ed-mono">{t.snapshot.title}</p>
                <p className="mb-5 mt-2 text-[13px]" style={{ color: 'var(--mut)' }}>{t.snapshot.location}</p>
                <dl className="grid grid-cols-3 border-y" style={{ borderColor: 'var(--line)' }}>
                  {t.snapshot.stats.map(([value, label], i) => (
                    <div key={label} className={`px-2 py-4 text-center ${i > 0 ? 'border-l' : ''}`} style={{ borderColor: 'var(--line)' }}>
                      <dd className="font-serif text-[34px] font-medium leading-none">{value}</dd>
                      <dt className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.07em]" style={{ color: 'var(--mut)' }}>{label}</dt>
                    </div>
                  ))}
                </dl>
                {t.snapshot.rows.map(([label, value, sub]) => (
                  <div key={label} className="border-b py-4 last:border-b-0" style={{ borderColor: 'var(--line)' }}>
                    <p className="ed-mono">{label}</p>
                    <p className="mb-1 mt-1.5 text-[15px] font-semibold">{value}</p>
                    <p className="text-[13px]" style={{ color: 'var(--mut)' }}>{sub}</p>
                  </div>
                ))}
                <Tags items={t.snapshot.chips} className="mt-2" />
              </aside>
            </Reveal>
          </div>
        </section>

        {/* 01 SELECTED WORK */}
        <section id="projects" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.work.eyebrow} title={t.work.title} sub={t.work.sub} />
          <div className="grid gap-7 md:grid-cols-2">
            {PROJECTS.map((project, i) => {
              const p = project[lang]
              return (
                <Reveal key={project.id} delay={(i % 2) * 120} className="h-full">
                  <article className="ed-card flex h-full flex-col">
                    <ProjectPreview p={p} />
                    <div className="ed-meta"><span>{p.role}</span><span>{p.year}</span></div>
                    <h3>{p.title}</h3>
                    <p className="flex-1">{p.description}</p>
                    <Tags items={project.tags} />
                    <div className="mt-5 flex items-center gap-2.5">
                      <button onClick={() => setOpenProject(project)} className="ed-btn">
                        {t.work.viewDetails} <Icon name="arrow" size={15} />
                      </button>
                      <a href={GITHUB} target="_blank" rel="noreferrer" aria-label={`GitHub — ${p.title}`} className="ed-soc">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={SOCIALS[0].path} /></svg>
                      </a>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
          <Reveal delay={120}>
            <p className="mt-9">
              <a href={GITHUB} target="_blank" rel="noreferrer" className="ed-btn2">
                {t.work.moreOnGitHub} <Icon name="arrow" size={15} />
              </a>
            </p>
          </Reveal>
        </section>

        {/* 02 SKILLS */}
        <section id="skills" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} sub={t.skills.sub} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.skills.groups.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 110} className="h-full">
                <article className="ed-card h-full">
                  <div className="mb-3" style={{ color: 'var(--acc)' }}><Icon name={g.icon} size={20} /></div>
                  <h3 className="!m-0 font-mono !text-[13px] uppercase tracking-[0.09em]">{g.title}</h3>
                  <p className="mt-2 text-[13.5px]">{g.desc}</p>
                  <Tags items={g.skills} className="mt-3.5" />
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 03 ABOUT */}
        <section id="about" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} sub={t.about.sub} />
          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              {t.about.blocks.map(([label, heading, text], i) => (
                <Reveal key={label} delay={i * 110}>
                  <div className="mb-9 last:mb-0">
                    <p className="ed-mono">{label}</p>
                    <h3 className="mb-2 mt-2 font-serif text-2xl font-medium">{heading}</h3>
                    <p className="m-0 text-[15px] leading-[1.7]" style={{ color: 'var(--mut)' }}>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={150}>
              <aside className="ed-card">
                <p className="ed-mono">{t.about.quickFacts}</p>
                {t.about.facts.map(([k, v]) => (
                  <div key={k} className="border-b py-3.5" style={{ borderColor: 'var(--line)' }}>
                    <b className="mb-0.5 block text-[14.5px]">{k}</b>
                    <span className="text-[13px] leading-relaxed" style={{ color: 'var(--mut)' }}>{v}</span>
                  </div>
                ))}
                <div className="mt-4">
                  <p className="ed-mono">{t.about.languagesTitle}</p>
                  {t.about.languages.map(([name, level]) => (
                    <div key={name} className="flex justify-between py-2 text-sm">
                      <span>{name}</span>
                      <span style={{ color: 'var(--mut)' }}>{level}</span>
                    </div>
                  ))}
                </div>
                <p className="mb-5 mt-4 text-sm italic leading-relaxed" style={{ color: 'var(--mut)' }}>{t.about.quote}</p>
                <a href={CV} download className="ed-btn w-full"><Icon name="download" size={16} /> {t.downloadCv}</a>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* 04 EDUCATION */}
        <section id="education" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.education.eyebrow} title={t.education.title} sub={t.education.sub} />
          <div className="grid gap-6">
            <Reveal>
              <article className="ed-rowcard">
                <div className="ed-meta">
                  <span>{t.education.featured.period}</span>
                  <span className="ed-badge">{t.education.featured.badge}</span>
                </div>
                <h3>{t.education.featured.title}</h3>
                <p className="flex items-start gap-1.5 text-sm" style={{ color: 'var(--mut)' }}>
                  <Icon name="pin" size={15} className="mt-0.5 shrink-0" /> {t.education.featured.org}
                </p>
                <ul className="ed-dash">
                  {t.education.featured.bullets.map((b) => <li key={b}>— {b}</li>)}
                </ul>
              </article>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal className="h-full">
                <article className="ed-card h-full">
                  <p className="ed-mono">{t.education.school.label}</p>
                  <h3>{t.education.school.title}</h3>
                  <p>{t.education.school.desc}</p>
                </article>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <article className="ed-card h-full">
                  <p className="ed-mono">{t.education.certs.label}</p>
                  <ul className="ed-dash !mt-3">
                    {t.education.certs.items.map((c) => <li key={c}>— {c}</li>)}
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 05 EXPERIENCE */}
        <section id="experience" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} sub={t.experience.sub} />
          <div className="grid gap-6">
            {t.experience.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 110}>
                <article className="ed-rowcard">
                  <div className="ed-meta">
                    <span>{item.period}</span>
                    <span className={`ed-badge ${item.badgeSolid ? '' : 'ed-badge-out'}`}>{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="flex items-start gap-1.5 text-sm" style={{ color: 'var(--mut)' }}>
                    <Icon name="pin" size={15} className="mt-0.5 shrink-0" /> {item.org}
                  </p>
                  <ul className="ed-dash">
                    {item.bullets.map((b) => <li key={b}>— {b}</li>)}
                  </ul>
                  <Tags items={item.chips} />
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 06 WRITING */}
        <section id="writing" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.writing.eyebrow} title={t.writing.title} sub={t.writing.sub} />
          <div className="grid items-start gap-7 md:grid-cols-2">
            {t.writing.stories.map((story, i) => {
              const open = openStory === i
              return (
                <Reveal key={story.title} delay={i * 120} className="h-full">
                  <article className="ed-card flex h-full flex-col">
                    <div className="ed-meta">
                      <span style={{ color: 'var(--acc)' }}>{story.meta[0]}</span>
                      <span>{story.meta[1]}</span>
                    </div>
                    <h3 className="!text-[26px]">{story.title}</h3>
                    <p>{story.excerpt}</p>
                    {open && (
                      <div id={`story-body-${i}`}>
                        {story.body.map((para) => (
                          <p key={para.slice(0, 24)} className="mt-3.5">{para}</p>
                        ))}
                      </div>
                    )}
                    <p className="mb-6 mt-4 text-sm leading-[1.65]" style={{ color: 'var(--mut)' }}>
                      <b style={{ color: 'var(--ink)' }}>{t.writing.lessonLabel}</b> {story.lesson}
                    </p>
                    <button
                      onClick={() => setOpenStory(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`story-body-${i}`}
                      className="ed-btn2 mt-auto self-start">
                      {open ? t.writing.readLess : <>{t.writing.readMore} <Icon name="arrow" size={15} /></>}
                    </button>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* 07 PROBLEM DIARY */}
        <section id="diary" className="ed-wrap pb-2 pt-[72px]">
          <SectionHeading eyebrow={t.diary.eyebrow} title={t.diary.title} sub={t.diary.sub} />
          <div className="grid gap-6">
            {t.diary.entries.map(([num, title, tag, broke, fixed, rule], i) => (
              <Reveal key={num} delay={i * 110}>
                <article className="grid gap-2 rounded-2xl border p-6 sm:p-[26px] md:grid-cols-[64px_1fr] md:gap-[22px]"
                  style={{ borderColor: 'var(--line)', background: 'var(--panel)' }}>
                  <div className="font-mono text-[30px] leading-none" style={{ color: 'var(--acc)', opacity: 0.75 }} aria-hidden="true">{num}</div>
                  <div>
                    <h3 className="inline font-serif text-2xl font-medium">{title}</h3>
                    <span className="ed-badge ed-badge-out ml-3 align-middle">{tag}</span>
                    <div className="mt-5 grid gap-6 md:grid-cols-3">
                      {[broke, fixed, rule].map((text, j) => (
                        <div key={t.diary.labels[j]}>
                          <p className="ed-mono">{t.diary.labels[j]}</p>
                          <p className="mt-2 text-[13.5px] leading-[1.65]" style={{ color: 'var(--mut)' }}>{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 08 CONTACT */}
        <section id="contact" className="ed-wrap pb-[72px] pt-[72px]">
          <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} sub={t.contact.sub} />
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <article className="ed-card">
                <h3 className="!mt-0">{t.contact.resumeTitle}</h3>
                <p>{t.contact.resumeDesc}</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a href={CV} download className="ed-btn"><Icon name="download" size={16} /> {t.downloadCv}</a>
                  <a href={CV} target="_blank" rel="noreferrer" className="ed-btn2">{t.viewCv}</a>
                </div>
                <p className="mt-4 text-[12.5px]" style={{ color: 'var(--mut)' }}>{t.contact.cvUpdated}</p>
              </article>
              <div className="mt-3.5 flex items-center gap-3.5 rounded-[13px] border px-4 py-3.5"
                style={{ borderColor: 'var(--line)', background: 'var(--panel)' }}>
                <span style={{ color: 'var(--acc)' }}><Icon name="mail" size={19} /></span>
                <div className="min-w-0">
                  <p className="ed-mono">{t.contact.emailLabel}</p>
                  <a href={`mailto:${EMAIL}`} className="mt-0.5 block break-all text-[14.5px] font-semibold">{EMAIL}</a>
                </div>
                <button onClick={copyEmail}
                  className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 px-2 text-[13px] font-bold"
                  style={{ color: 'var(--acc)' }}>
                  {copied ? <Icon name="check" size={14} /> : null}
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
                <span className="sr-only" role="status">{copied ? t.contact.copied : ''}</span>
              </div>
              <div className="mt-3.5 flex items-center gap-3.5 rounded-[13px] border px-4 py-3.5"
                style={{ borderColor: 'var(--line)', background: 'var(--panel)' }}>
                <span style={{ color: 'var(--acc)' }}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z" /></svg>
                </span>
                <div className="min-w-0">
                  <p className="ed-mono">{t.contact.whatsappLabel}</p>
                  <p className="mt-0.5 text-[14.5px] font-semibold">{t.contact.whatsappValue}</p>
                </div>
                <a href={WHATSAPP} target="_blank" rel="noreferrer"
                  className="ml-auto inline-flex min-h-11 shrink-0 items-center px-2 text-[13px] font-bold"
                  style={{ color: 'var(--acc)' }}>
                  {t.contact.chat}
                </a>
              </div>
              <div data-tour="social" className="mt-5 rounded-[13px]">
                <SocialButtons />
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-semibold">
                  <a href={FACEBOOK} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center" style={{ color: 'var(--mut)' }}>Facebook</a>
                  <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center" style={{ color: 'var(--mut)' }}>Instagram</a>
                  <a href={THREADS} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center" style={{ color: 'var(--mut)' }}>Threads</a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={130}>
              <ContactForm t={t} />
              <p className="mt-3.5 text-center text-[12.5px]" style={{ color: 'var(--mut)' }}>{t.contact.replyNote}</p>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t" style={{ borderColor: 'var(--line)' }}>
        <div className="ed-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-7 text-[13.5px]" style={{ color: 'var(--mut)' }}>
          <span className="flex items-center gap-3">
            <LogoMark size={30} />
            <span>{t.footerLocation}</span>
          </span>
          <span className="hidden lg:inline">{t.footerRoles}</span>
          <span>{t.builtWith}</span>
          <a href="#home" className="inline-flex min-h-11 items-center gap-1.5 font-semibold" style={{ color: 'var(--acc)' }}>
            {t.backToTop} ↑
          </a>
        </div>
      </footer>

      {showTop && (
        <a href="#home" aria-label={t.backToTop}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[65] flex h-12 w-12 items-center justify-center rounded-[10px] border transition-opacity hover:opacity-85"
          style={{ background: 'var(--acc-solid)', color: 'var(--on-acc)', borderColor: 'var(--acc-solid)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </a>
      )}

      <CaseStudyModal project={openProject} t={t} lang={lang} onClose={() => setOpenProject(null)} />
    </div>
  )
}
