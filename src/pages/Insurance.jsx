import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { EMAIL, PHONE, PHONE_DISPLAY } from '../constants/contact'

// For insurance employers (CSR, broker trainee, sales assistant). Keep it true: Ivan is STUDYING for the
// RIBO Level 1 licence; change the status line only when he has actually passed.
// ReadyInCanada is Ivan's own site for free Canadian licence study kits; it links on to the RIBO app.
export const RIBO_APP_URL = 'https://readyincanada.com/ribo/'

const app = [
  '8 short lessons and a glossary of abbreviations',
  '490 original practice questions with explanations, by exam topic',
  'A timed 115-question mock exam in the real exam’s proportions',
  'About 7 hours of audio: lessons, memory drills and every question read aloud',
  'Tracks what you missed, with a “review my mistakes” mode; works offline and installs on a phone',
]

const fit = [
  {
    title: 'Customer service and sales',
    body: 'In-store sales at Chatr Mobile: finding out what people need, explaining plans in plain words and closing the same day.',
  },
  {
    title: 'I know houses',
    body: 'Window installer and framer on Ontario homes. I understand roofs, water damage, windows and how a house is built, which helps with property claims and quotes.',
  },
  {
    title: 'Careful and reliable',
    body: 'Worked as an Ontario security guard: clear incident notes, rules followed, on time. CompTIA Security+ too.',
  },
]

export default function Insurance() {
  useEffect(() => {
    document.title = 'Insurance: studying for RIBO Level 1 | Ivan Veremchuk'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-page text-ink transition-colors">
      <header className="flex items-center gap-4 px-4 py-5 md:px-8">
        <Link to="/" className="text-lg font-semibold tracking-tight text-ink">
          Ivan Veremchuk
        </Link>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </header>

      <main className="px-4 pb-20 md:px-8">
        <article className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Insurance</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Studying for the RIBO Level 1 licence, open to insurance roles in the GTA
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            I&apos;m preparing for the RIBO Level 1 (entry-level general insurance broker) exam on December 21, 2026.
            Once licensed, I&apos;m open to a customer service, sales assistant or broker trainee role in Toronto,
            Mississauga or the GTA.
          </p>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">I built a free study app for the exam</h2>
            <p className="mt-3 leading-relaxed">
              To learn the material properly, I made a study app and shared it for free. Writing 490 questions with
              explanations is how I learned auto, home and commercial coverages, not just memorized them.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
              {app.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <a
              href={RIBO_APP_URL}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-block rounded-full bg-ink px-5 py-3 font-semibold text-page transition-opacity hover:opacity-90"
            >
              Open the study app at readyincanada.com/ribo ↗
            </a>
            <p className="mt-4 text-sm text-muted">
              Not affiliated with or endorsed by RIBO. The questions are original practice questions, not real exam
              questions. Audio narration is AI-generated.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Why I&apos;d fit an insurance team</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {fit.map((f) => (
                <div key={f.title} className="rounded-2xl bg-surface p-5 ring-1 ring-line">
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-2xl bg-surface p-6 ring-1 ring-line">
            <p className="leading-relaxed">
              Let&apos;s talk:{' '}
              <a href={`mailto:${EMAIL}?subject=Insurance%20role`} className="font-medium underline-offset-4 hover:text-accent hover:underline">
                {EMAIL}
              </a>{' '}
              ·{' '}
              <a href={`tel:${PHONE}`} className="font-medium underline-offset-4 hover:text-accent hover:underline">
                {PHONE_DISPLAY}
              </a>
              . More about me on the{' '}
              <Link to="/" className="font-medium underline-offset-4 hover:text-accent hover:underline">
                home page
              </Link>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  )
}
