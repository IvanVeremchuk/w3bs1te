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
  { id: 'hire', label: 'Hire me' },
  { id: 'services', label: 'For businesses' },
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
    body: 'In-store sales at Chatr Mobile: finding out what people need and closing the same day. Writing the RIBO Level 1 insurance exam in December 2026.',
  },
  {
    title: 'Remote AI builder',
    body: 'I build and ship working products with AI coding tools (Claude Code): websites, a phone AI, a study app. Three are live, listed below.',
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
    status: 'Works on real calls (demo line below). No paying clients yet.',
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
    prices: ['$150 for one video', '$450 a month for 4 videos', '$40 for a voiceover only'],
    body: 'Short vertical videos for Reels, TikTok, Facebook and YouTube Shorts, made from your photos, clips and text, with an AI voiceover and captions. You see a draft before anything is posted, and you get one round of changes. All voices are AI voices and are labelled as AI.',
    link: { href: SAMPLES_URL, label: 'Samples: the videos I made for my own product ↗' },
  },
  {
    name: 'AI phone receptionist',
    prices: ['From $129 a month'],
    body: 'Pulse Dispatch answers the calls you miss on site, in your business’s name, and texts you the job. Call the demo line (289) 914-3787 to hear it. It’s new: no paying clients yet.',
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
  { date: 'Dec 8', text: 'Started offering AI ad videos to small businesses; first ads posted on Facebook.' },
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

const btn = 'inline-flex h-12 items-center justify-center rounded-full px-6 font-semibold transition-transform duration-150 active:scale-[0.97]'
const btnMain = `${btn} bg-accent text-accent-ink hover:opacity-90`
const btnSecond = `${btn} bg-ink/[0.07] text-ink hover:bg-ink/[0.12]`
const textLink = 'font-semibold text-accent underline-offset-4 hover:underline'

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-page/95 transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 md:px-8">
        <a href="#top" onClick={(e) => scrollToId(e, 'top')} className="whitespace-nowrap text-lg font-semibold tracking-tight text-ink">
          Ivan Veremchuk
        </a>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => scrollToId(e, link.id)}
              className="text-[15px] font-medium text-ink transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <ThemeToggle />
          <a href="#contact" onClick={(e) => scrollToId(e, 'contact')} className={`${btnMain} h-11 px-4 text-[15px]`}>
            Contact
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="px-4 pb-16 pt-8 md:px-8 md:pb-28 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-start gap-6 md:grid-cols-[11rem_1fr] md:gap-12">
        <img
          src="/images/6~2.jpg"
          alt="Ivan Veremchuk"
          width="484"
          height="605"
          fetchpriority="high"
          className="aspect-[4/5] w-28 rounded-2xl object-cover md:mt-2 md:w-44"
        />
        <div>
          <h1 className="text-[2.75rem] font-semibold leading-[1] tracking-tight text-ink md:text-7xl">
            Installer and AI builder.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink md:text-xl">
            I&apos;m Ivan, a window installer in Etobicoke, open to new work since my job ended this month. I also
            make AI ad videos and an AI phone receptionist for small businesses.
          </p>
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
            <a
              href="#hire"
              onClick={(e) => scrollToId(e, 'hire')}
              className="group rounded-2xl bg-surface p-5 transition-transform duration-150 active:scale-[0.98]"
            >
              <span className="block text-lg font-semibold text-ink">Hiring?</span>
              <span className="mt-1 block leading-snug text-ink">Installer, sales or remote AI work</span>
              <span className="mt-3 block font-semibold text-accent group-hover:underline">See my experience →</span>
            </a>
            <a
              href="#services"
              onClick={(e) => scrollToId(e, 'services')}
              className="group rounded-2xl bg-surface p-5 transition-transform duration-150 active:scale-[0.98]"
            >
              <span className="block text-lg font-semibold text-ink">Small business?</span>
              <span className="mt-1 block leading-snug text-ink">AI ad videos from $150</span>
              <span className="mt-3 block font-semibold text-accent group-hover:underline">See what I make →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Hire() {
  return (
    <section id="hire" className="bg-surface px-4 py-16 transition-colors md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-5xl">Hire me</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
          Full time, from now. West GTA in person, or remote for AI work.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {openTo.map((o) => (
            <div key={o.title}>
              <h3 className="text-xl font-semibold text-ink">{o.title}</h3>
              <p className="mt-2 leading-relaxed text-ink">{o.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-14">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-ink">Experience</h3>
            <ol className="mt-6 space-y-6">
              {experience.map((job) => (
                <li key={job.role} className="grid grid-cols-[3.5rem_1fr] gap-4">
                  <span className="pt-0.5 font-semibold tabular-nums text-muted">{job.year}</span>
                  <div>
                    <p className="font-semibold text-ink">
                      {job.role} <span className="font-normal text-muted">· {job.org}</span>
                    </p>
                    <p className="mt-1 leading-relaxed text-ink">{job.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-ink">Licences and training</h3>
            <ul className="mt-6 space-y-3">
              {credentials.map((c) => (
                <li key={c} className="leading-relaxed text-ink">{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-16 text-2xl font-semibold tracking-tight text-ink">What I built on my own</h3>
        <ul className="mt-6 space-y-4">
          {built.map((b) => (
            <li key={b.name} className="grid gap-2 rounded-2xl bg-page p-5 md:grid-cols-[14rem_1fr] md:gap-8 md:p-6">
              <a href={b.href} target="_blank" rel="noopener" className="text-lg font-semibold text-ink underline-offset-4 hover:text-accent hover:underline">
                {b.name} ↗
              </a>
              <div>
                <p className="leading-relaxed text-ink">{b.what}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{b.status}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-ink">
          How I marketed Pulse Dispatch for under $31, with the real numbers:{' '}
          <Link to="/case-study" className={textLink}>case study</Link>.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={JOB_MAIL} className={btnMain}>Email me about a job</a>
          <p className="text-muted">Resume on request, or call {PHONE_DISPLAY}.</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="px-4 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-5xl">For small businesses</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
          Prices are plus HST. Call or text me, tell me about your business, and I&apos;ll tell you what I can do.
        </p>
        <div className="mt-10 space-y-12 md:space-y-14">
          {services.map((s) => (
            <article key={s.name} className="grid gap-4 md:grid-cols-[1fr_1.6fr] md:gap-14">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-ink">{s.name}</h3>
                <ul className="mt-3 space-y-1">
                  {s.prices.map((p) => (
                    <li key={p} className="text-lg font-semibold tabular-nums text-accent">{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-lg leading-relaxed text-ink">{s.body}</p>
                {s.link && (
                  <a href={s.link.href} target="_blank" rel="noopener" className={`mt-3 inline-block ${textLink}`}>
                    {s.link.label}
                  </a>
                )}
                {s.route && (
                  <Link to={s.route.to} className={`mt-3 inline-block ${textLink}`}>
                    {s.route.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${CLIENT_PHONE}`} className={btnMain}>Call or text {CLIENT_PHONE_DISPLAY}</a>
          <a href={CLIENT_MAIL} className={btnSecond}>Email me</a>
        </div>
      </div>
    </section>
  )
}

function Now() {
  return (
    <section id="now" className="bg-surface px-4 py-16 transition-colors md:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.6fr] md:gap-14">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-5xl">Now</h2>
          <p className="mt-3 text-muted">Updated {UPDATED}</p>
        </div>
        <ul className="space-y-4">
          {now.map((s) => (
            <li key={s.text} className="grid grid-cols-[5rem_1fr] gap-4 text-lg leading-relaxed">
              <span className="font-semibold tabular-nums text-muted">{s.date}</span>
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
      <section id="contact" className="px-4 py-16 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-5xl">Contact</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <h3 className="text-xl font-semibold text-ink">About a job</h3>
              <p className="mt-2 leading-relaxed text-ink">Email is best. Resume on request.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={JOB_MAIL} className={btnMain}>{EMAIL}</a>
                <a href={`tel:${PHONE}`} className={btnSecond}>{PHONE_DISPLAY}</a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener" className={btnSecond}>LinkedIn ↗</a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">For your business</h3>
              <p className="mt-2 leading-relaxed text-ink">Call or text. If I can&apos;t pick up, my AI assistant takes a message.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={`tel:${CLIENT_PHONE}`} className={btnMain}>{CLIENT_PHONE_DISPLAY}</a>
                <a href={CLIENT_MAIL} className={btnSecond}>Email</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-surface px-4 py-10 transition-colors md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-2xl font-semibold tracking-tight text-ink">Ivan Veremchuk</p>
          <p className="mt-2 text-sm text-muted">
            Etobicoke, Toronto ·{' '}
            <Link to="/insurance" className="underline-offset-4 hover:text-accent hover:underline">insurance</Link> ·{' '}
            <Link to="/case-study" className="underline-offset-4 hover:text-accent hover:underline">case study</Link> ·{' '}
            <Link to="/3d-work" className="underline-offset-4 hover:text-accent hover:underline">3D hobby work</Link>
          </p>
          <p className="mt-2 text-sm text-muted">
            This site uses Google Analytics (cookies) to count visits. No ads, and nothing is sold.
          </p>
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
