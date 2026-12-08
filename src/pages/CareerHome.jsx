import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { EMAIL, PHONE, PHONE_DISPLAY, CLIENT_PHONE, CLIENT_PHONE_DISPLAY } from '../constants/contact'

// Keep every line true and dated. Facts as of UPDATED; change them when they change.
const UPDATED = 'December 8, 2026'
const LINKEDIN_URL = 'https://www.linkedin.com/in/ivan-ver'
const PULSE_URL = 'https://www.pulsedispatchai.com/?utm_source=ivanveremchuk.com&utm_medium=referral'
const PACKETCHECK_URL = 'https://packetcheck.net/?utm_source=ivanveremchuk.com&utm_medium=referral'
const RIBO_URL = 'https://readyincanada.com/ribo/'
const SAMPLES_URL = 'https://www.instagram.com/pulsedispatchai/'
const JOB_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Job opportunity')}`
const CLIENT_MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Video or receptionist for my business')}`

const navLinks = [
  { id: 'hire', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'now', label: 'Now' },
  { id: 'contact', label: 'Contact' },
]

const openTo = [
  {
    title: 'Window, door and framing jobs',
    body: 'Installer at Panes Window in 2026 and house framer in 2025. Working at Heights and WHMIS, G licence, own car and tools.',
  },
  {
    title: 'Sales and customer service',
    body: 'In-store sales at Chatr Mobile. Writing the RIBO Level 1 insurance exam in December 2026.',
  },
  {
    title: 'Remote AI builder',
    body: 'I build small products with AI coding tools (Claude Code). Three are live, listed below.',
  },
]

const experience = [
  { year: '2026', role: 'Window installer', org: 'Panes Window', detail: 'Commercial and residential windows and doors: install, glazing, sealing and trim. The job ended in December 2026.' },
  { year: '2025', role: 'Renovation and construction framer', org: 'Belarta Carpentry', detail: 'Framed full houses with a lead carpenter, from foundation to roof.' },
  { year: '2024', role: 'Security guard', org: 'Pinnacle Security Services', detail: 'Secured construction sites against unauthorized access.' },
  { year: '2023', role: 'Sales and customer associate', org: 'Chatr Mobile', detail: 'Guided customers to the right plan, closed same-day activations, handled transactions.' },
]

const built = [
  {
    name: 'Pulse Dispatch',
    href: PULSE_URL,
    what: 'An AI receptionist for small trade businesses: answers missed calls in the business’s name and texts the job to the owner.',
    status: 'Works on real calls. No paying clients yet.',
  },
  {
    name: 'RIBO Level 1 study app',
    href: RIBO_URL,
    what: 'A free app for the Ontario insurance broker exam: 490 practice questions, a timed mock exam and about 7 hours of AI-narrated audio.',
    status: 'Live and free at readyincanada.com.',
  },
  {
    name: 'PacketCheck',
    href: PACKETCHECK_URL,
    what: 'A free 30-second scan that checks whether someone could be remotely accessing your computer.',
    status: 'Live and free at packetcheck.net.',
  },
]

const credentials = [
  'Ontario security guard licence: renewal in progress',
  'RIBO Level 1: writing the exam in December 2026',
  'CompTIA Security+ (2024)',
  'WHMIS (2026), Working at Heights (2024)',
  'First Aid / CPR C: expired July 2026, to redo',
  'Ontario G driver’s licence, own car',
  'Diploma, Architecture and Design (2017)',
  'Open Work Permit: no sponsorship needed',
]

const services = [
  {
    name: 'AI ad videos and voiceovers',
    prices: ['$150 a video · $450 a month for 4 · $40 voiceover only'],
    body: 'Short vertical videos for Reels, TikTok, Facebook and YouTube Shorts, made from your photos and text, with an AI voiceover and captions. You see a draft first. The voices are AI and labelled as AI.',
    link: { href: SAMPLES_URL, label: 'Samples I made for my own product ↗' },
  },
  {
    name: 'AI phone receptionist',
    prices: ['From $129 a month'],
    body: 'Pulse Dispatch answers the calls you miss, in your business’s name, and texts you the job. Demo line: (289) 914-3787. It’s new, with no paying clients yet.',
    link: { href: PULSE_URL, label: 'pulsedispatchai.com ↗' },
  },
  {
    name: 'Window and door replacement',
    prices: ['From $150 a window, labour'],
    body: 'Burlington, Milton and Caledon only. Same-size windows and doors on the ground floor, foggy glass units and small repairs.',
    route: { to: '/windows', label: 'Prices and towns →' },
  },
]

const now = [
  { date: 'Dec 2026', text: 'My window installer job ended. Interviewing for installer and sales jobs, and applying for remote AI-builder work.' },
  { date: 'Dec 8', text: 'Started offering AI videos to small businesses.' },
  { date: 'Dec 21', text: 'RIBO Level 1 insurance exam.' },
  { date: 'Next', text: 'Security licence: police check sent Dec 1, then I renew online. First Aid / CPR C: redo in class.' },
]

function scrollToId(event, id) {
  const el = document.getElementById(id)
  if (!el) return
  event.preventDefault()
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.pushState(null, '', `#${id}`)
}

const btnMain =
  'inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 font-medium text-accent-ink transition-opacity duration-150 hover:opacity-90'
const textLink = 'font-medium text-accent underline-offset-4 hover:underline'
const h2 = 'text-2xl font-semibold tracking-tight text-ink md:text-3xl'
const h3 = 'text-lg font-semibold text-ink'
const section = 'px-4 py-12 md:px-8 md:py-20'

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-page/95 transition-colors">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-4 px-4 md:px-8">
        <a href="#top" onClick={(e) => scrollToId(e, 'top')} className="whitespace-nowrap font-semibold text-ink">
          Ivan Veremchuk
        </a>
        <nav aria-label="Main" className="ml-auto flex items-center gap-4 md:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => scrollToId(e, link.id)}
              className={`text-[15px] text-ink transition-colors hover:text-accent ${link.id === 'contact' ? '' : 'hidden md:inline'}`}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="px-4 pb-12 pt-8 md:px-8 md:pb-20 md:pt-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-start md:gap-10">
        <img
          src="/images/6~2.jpg"
          alt="Ivan Veremchuk"
          width="484"
          height="605"
          fetchpriority="high"
          className="aspect-[4/5] w-24 shrink-0 rounded-xl object-cover md:w-32"
        />
        <div>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
            Window installer and AI builder
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
            I&apos;m Ivan, from Etobicoke. My installer job ended this month and I&apos;m looking for work. I also
            make AI videos and a phone answering tool for small businesses.
          </p>
          <p className="mt-5 flex flex-col gap-2 sm:flex-row sm:gap-6">
            <a href="#hire" onClick={(e) => scrollToId(e, 'hire')} className={textLink}>
              Hiring? My experience →
            </a>
            <a href="#services" onClick={(e) => scrollToId(e, 'services')} className={textLink}>
              Small business? What I make →
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

function Hire() {
  return (
    <section id="hire" className={`bg-surface transition-colors ${section}`}>
      <div className="mx-auto max-w-5xl">
        <h2 className={h2}>Work I&apos;m looking for</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink">
          Full time. In person in the west GTA, or remote for AI work.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
          {openTo.map((o) => (
            <div key={o.title}>
              <h3 className={h3}>{o.title}</h3>
              <p className="mt-1 leading-relaxed text-ink">{o.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-14">
          <div>
            <h3 className={h3}>Experience</h3>
            <ol className="mt-4 space-y-5">
              {experience.map((job) => (
                <li key={job.role} className="grid grid-cols-[3.5rem_1fr] gap-4">
                  <span className="tabular-nums text-muted">{job.year}</span>
                  <div>
                    <p className="text-ink">
                      {job.role} <span className="text-muted">· {job.org}</span>
                    </p>
                    <p className="mt-1 leading-relaxed text-muted">{job.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className={h3}>Licences and training</h3>
            <ul className="mt-4 space-y-2">
              {credentials.map((c) => (
                <li key={c} className="leading-relaxed text-ink">{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className={`mt-12 ${h3}`}>Things I built</h3>
        <ul className="mt-4 space-y-4">
          {built.map((b) => (
            <li key={b.name} className="max-w-3xl leading-relaxed">
              <a href={b.href} target="_blank" rel="noopener" className={textLink}>
                {b.name} ↗
              </a>
              <span className="text-ink">: {b.what}</span> <span className="text-muted">{b.status}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-muted">
          How I marketed Pulse Dispatch for under $31, with the numbers:{' '}
          <Link to="/case-study" className={textLink}>case study</Link>.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <a href={JOB_MAIL} className={btnMain}>Email me about a job</a>
          <p className="text-muted">Resume on request.</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className={section}>
      <div className="mx-auto max-w-5xl">
        <h2 className={h2}>For small businesses</h2>
        <p className="mt-3 text-muted">Prices are plus HST.</p>
        <div className="mt-8 space-y-8">
          {services.map((s) => (
            <article key={s.name} className="grid gap-2 md:grid-cols-[1fr_1.6fr] md:gap-14">
              <div>
                <h3 className={h3}>{s.name}</h3>
                {s.prices.map((p) => (
                  <p key={p} className="mt-1 tabular-nums text-muted">{p}</p>
                ))}
              </div>
              <div>
                <p className="leading-relaxed text-ink">{s.body}</p>
                {s.link && (
                  <a href={s.link.href} target="_blank" rel="noopener" className={`mt-2 inline-block ${textLink}`}>
                    {s.link.label}
                  </a>
                )}
                {s.route && (
                  <Link to={s.route.to} className={`mt-2 inline-block ${textLink}`}>
                    {s.route.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <a href={`tel:${CLIENT_PHONE}`} className={btnMain}>Call or text {CLIENT_PHONE_DISPLAY}</a>
          <a href={CLIENT_MAIL} className={textLink}>or email me</a>
        </div>
      </div>
    </section>
  )
}

function Now() {
  return (
    <section id="now" className={`bg-surface transition-colors ${section}`}>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_1.6fr] md:gap-14">
        <div>
          <h2 className={h2}>Now</h2>
          <p className="mt-2 text-muted">Updated {UPDATED}</p>
        </div>
        <ul className="space-y-3">
          {now.map((s) => (
            <li key={s.text} className="grid grid-cols-[5rem_1fr] gap-4 leading-relaxed">
              <span className="tabular-nums text-muted">{s.date}</span>
              <span className="text-ink">{s.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <>
      <section id="contact" className={section}>
        <div className="mx-auto max-w-5xl">
          <h2 className={h2}>Contact</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <h3 className={h3}>About a job</h3>
              <p className="mt-2 leading-relaxed text-ink">
                Email <a href={JOB_MAIL} className={textLink}>{EMAIL}</a>
              </p>
              <p className="mt-1 leading-relaxed text-muted">
                or call <a href={`tel:${PHONE}`} className="underline-offset-4 hover:text-accent hover:underline">{PHONE_DISPLAY}</a> ·{' '}
                <a href={LINKEDIN_URL} target="_blank" rel="noopener" className="underline-offset-4 hover:text-accent hover:underline">
                  LinkedIn ↗
                </a>
              </p>
            </div>
            <div>
              <h3 className={h3}>For your business</h3>
              <p className="mt-2 leading-relaxed text-ink">
                Call or text <a href={`tel:${CLIENT_PHONE}`} className={textLink}>{CLIENT_PHONE_DISPLAY}</a>
              </p>
              <p className="mt-1 leading-relaxed text-muted">If I can&apos;t pick up, an AI assistant takes a message.</p>
            </div>
          </div>
        </div>
      </section>
      <footer className="px-4 pb-10 md:px-8">
        <div className="mx-auto max-w-5xl text-sm text-muted">
          <p>
            Ivan Veremchuk · Etobicoke, Toronto ·{' '}
            <Link to="/insurance" className="underline-offset-4 hover:text-accent hover:underline">insurance</Link> ·{' '}
            <Link to="/case-study" className="underline-offset-4 hover:text-accent hover:underline">case study</Link> ·{' '}
            <Link to="/3d-work" className="underline-offset-4 hover:text-accent hover:underline">3D hobby work</Link>
          </p>
          <p className="mt-2">This site uses Google Analytics (cookies) to count visits. No ads, and nothing is sold.</p>
        </div>
      </footer>
    </>
  )
}

function CareerHome() {
  useEffect(() => {
    const hash = window.location.hash
    if (hash && hash !== '#top') {
      setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 100)
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip bg-page text-ink transition-colors">
      <Header />
      <main>
        <Hero />
        <Hire />
        <Services />
        <Now />
        <Contact />
      </main>
    </div>
  )
}

export default CareerHome
