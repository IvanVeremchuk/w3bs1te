import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import PulseDispatchCard from '../components/windows/PulseDispatchCard'
import { EMAIL, PHONE, PHONE_DISPLAY } from '../constants/contact'

const LINKEDIN_URL = 'https://www.linkedin.com/in/ivan-ver'
const PACKETCHECK_URL = 'https://packetcheck.net/?utm_source=ivanveremchuk.com&utm_medium=referral'
const HIRE_SUBJECT = 'Job opportunity'

const navLinks = [
  { id: 'roles', label: 'What I do' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const roles = [
  {
    title: 'Security',
    body: 'Licensed Ontario security guard. I have secured construction sites: patrols, access control and clear incident notes.',
    points: ['Day shifts and mobile patrol', 'G licence and my own car', 'First Aid / CPR C (renewing)'],
  },
  {
    title: 'Customer service and sales',
    body: 'In-store sales at Chatr Mobile: finding out what people need, explaining plans in plain words and closing the same day.',
    points: ['Counter, front desk and phone', 'Inside sales and appointment booking', 'In office or hybrid, west GTA'],
  },
  {
    title: 'Marketing and AI tools (entry level)',
    body: 'I built and launched my own product website and listed it on software directories. I use AI tools every day and learn new software fast.',
    points: ['Junior marketing or coordinator roles', 'Website, content and listings', 'Learning Google Ads and Analytics'],
  },
]

const experience = [
  { year: '2026', role: 'Window installer', org: 'Panes Window', detail: 'Commercial and residential windows and doors: install, glazing, sealing and trim.' },
  { year: '2025', role: 'Renovation and construction framer', org: 'Belarta Carpentry', detail: 'Framed full houses with a lead carpenter, from foundation to roof.' },
  { year: '2024', role: 'Security guard', org: 'Pinnacle Security Services', detail: 'Secured construction sites against unauthorized access.' },
  { year: '2023', role: 'Sales and customer associate', org: 'Chatr Mobile', detail: 'Guided customers to the right plan, closed same-day activations, handled transactions.' },
]

const credentials = [
  'Ontario Security Guard licence',
  'CompTIA Security+ (2024)',
  'First Aid / CPR C',
  'WHMIS (2026)',
  'Working at Heights (2024)',
  'Ontario G driver’s licence, own vehicle',
  'Diploma, Architecture and Design, Chernivtsi Polytechnic College (2017)',
]

function scrollToId(event, id) {
  const el = document.getElementById(id)
  if (!el) return
  event.preventDefault()
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.pushState(null, '', `#${id}`)
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md transition-colors">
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
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(HIRE_SUBJECT)}`}
            className="inline-flex h-11 items-center whitespace-nowrap rounded-full bg-accent px-4 text-[15px] font-semibold text-accent-ink transition-transform duration-150 active:scale-95"
          >
            Email me
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="px-4 pb-14 pt-8 md:px-8 md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Open to work · Etobicoke, Mississauga, Brampton</p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
            Licensed security guard. Customer service and sales.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink md:text-xl">
            I&apos;m Ivan, based in Etobicoke with my own car. Licensed Ontario security guard, with in-store sales
            experience at Chatr Mobile and a construction background.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            Looking for security guard work (day shifts or mobile patrol) and customer service or inside sales
            roles. Available to start right away. Open Work Permit: no sponsorship needed.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(HIRE_SUBJECT)}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-accent-ink transition-transform duration-150 active:scale-[0.97]"
            >
              Email {EMAIL}
            </a>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-surface px-6 font-semibold text-ink ring-1 ring-line transition-transform duration-150 hover:ring-muted active:scale-[0.97]"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <img
          src="/images/6~2.jpg"
          alt="Ivan Veremchuk"
          width="484"
          height="605"
          fetchpriority="high"
          className="mx-auto aspect-[4/5] w-56 rounded-2xl object-cover ring-1 ring-line md:w-full md:max-w-sm"
        />
      </div>
    </section>
  )
}

function Roles() {
  return (
    <section id="roles" className="px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">What I can do for you</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {roles.map((role) => (
            <article key={role.title} className="rounded-2xl bg-surface p-6 ring-1 ring-line">
              <h3 className="text-xl font-semibold text-ink">{role.title}</h3>
              <p className="mt-3 leading-relaxed text-ink">{role.body}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-muted">
                {role.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="bg-surface px-4 py-14 transition-colors md:px-8 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Experience</h2>
          <ol className="mt-8 space-y-6">
            {experience.map((job) => (
              <li key={job.role} className="grid grid-cols-[4rem_1fr] gap-4">
                <span className="pt-0.5 font-semibold tabular-nums text-muted">{job.year}</span>
                <div>
                  <p className="font-semibold text-ink">
                    {job.role} <span className="font-normal text-muted">· {job.org}</span>
                  </p>
                  <p className="mt-1 leading-relaxed text-muted">{job.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Licences and training</h2>
          <ul className="mt-8 space-y-3">
            {credentials.map((c) => (
              <li key={c} className="flex gap-2 leading-relaxed text-ink">
                <span aria-hidden="true" className="text-accent">•</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Projects</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Things I built and launched on my own time. They show how I learn, write and get things finished.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-line">
            <h3 className="text-xl font-semibold text-ink">Pulse Dispatch</h3>
            <p className="mt-3 leading-relaxed text-ink">
              Small trade businesses lose jobs when they miss calls on site. I built an AI receptionist that answers
              in the business&apos;s name and texts each job to the owner. I wrote the website, set up the phone
              line and listed it on software directories. It&apos;s an early side project, not yet earning.
            </p>
            <PulseDispatchCard />
          </div>
          <div className="flex flex-col gap-6">
            <a
              href={PACKETCHECK_URL}
              target="_blank"
              rel="noopener"
              className="group rounded-2xl bg-surface p-6 ring-1 ring-line transition-colors hover:ring-muted"
            >
              <h3 className="text-xl font-semibold text-ink">PacketCheck</h3>
              <p className="mt-3 leading-relaxed text-ink">
                A free 30-second scan that checks whether someone could be remotely accessing your computer.
              </p>
              <p className="mt-3 text-sm font-semibold text-accent">packetcheck.net ↗</p>
            </a>
            <Link
              to="/case-study"
              className="group rounded-2xl bg-surface p-6 ring-1 ring-line transition-colors hover:ring-muted"
            >
              <h3 className="text-xl font-semibold text-ink">Marketing case study</h3>
              <p className="mt-3 leading-relaxed text-ink">
                Marketing Pulse Dispatch for under $25: reels, search, listings and outreach, with the real numbers
                and what I changed because of them.
              </p>
              <p className="mt-3 text-sm font-semibold text-accent">Read the case study →</p>
            </Link>
          </div>
        </div>
        <p className="mt-10 text-muted">
          Also:{' '}
          <Link to="/windows" className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
            window and door install
          </Link>{' '}
          ·{' '}
          <Link to="/3d-work" className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
            3D work
          </Link>{' '}
          ·{' '}
          <Link to="/insurance" className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
            insurance (RIBO Level 1 study app)
          </Link>
        </p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <>
      <section id="contact" className="bg-surface px-4 py-14 transition-colors md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Let&apos;s talk</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">
            Hiring for security, sales, customer service or a junior marketing role? Email or call me. Resume on request.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(HIRE_SUBJECT)}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-accent-ink transition-transform duration-150 active:scale-[0.97]"
            >
              {EMAIL}
            </a>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-page px-6 font-semibold text-ink ring-1 ring-line transition-transform duration-150 hover:ring-muted active:scale-[0.97]"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center justify-center rounded-full bg-page px-6 font-semibold text-ink ring-1 ring-line transition-transform duration-150 hover:ring-muted active:scale-[0.97]"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
      <footer className="px-4 py-8 md:px-8">
        <p className="mx-auto max-w-6xl text-sm text-muted">
          &copy; {new Date().getFullYear()} Ivan Veremchuk · Toronto, Ontario
        </p>
        <p className="mx-auto mt-2 max-w-6xl text-xs text-muted">
          This site uses Google Analytics (cookies) to count visits. No ads, and nothing is sold.
        </p>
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
    <div className="min-h-screen bg-page text-ink transition-colors">
      <Header />
      <main>
        <Hero />
        <Roles />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default CareerHome
