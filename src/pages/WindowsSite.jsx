import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { EMAIL, CLIENT_PHONE, CLIENT_PHONE_DISPLAY, WINDOWS_SUBJECT } from '../constants/contact'

// Only towns where no renovator licence was found (direct-work/licence-check.md, Dec 7, 2026).
// Toronto, Mississauga, Brampton, Vaughan and Oakville license renovators: never advertise there without one.
const TOWNS = 'Burlington, Milton and Caledon'

const prices = [
  ['Window, same size, ground floor', '$150 each'],
  ['Interior door', '$150'],
  ['Entry door', '$350'],
  ['Patio door', '$400'],
  ['Foggy glass unit replaced, glass included', 'from $350'],
  ['Measure visit for glass (taken off the price)', '$60'],
  ['Small repairs', '$60 an hour, 2-hour minimum'],
  ['Taking away old windows or doors', '$50 each, $100 minimum'],
]

const photos = [
  { src: '/images/IMG_20250219_103925097_HDR.webp', alt: 'Timber frame for a rear house addition' },
  { src: '/images/IMG_20250204_161447576_HDR.webp', alt: 'House framing in progress' },
]

export default function WindowsSite() {
  useEffect(() => {
    document.title = `Window and door replacement: ${TOWNS} | Ivan Veremchuk`
    window.scrollTo(0, 0)
  }, [])

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(WINDOWS_SUBJECT)}`

  return (
    <div className="min-h-screen overflow-x-clip bg-page text-ink transition-colors">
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
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Window and door replacement
          </h1>
          <p className="mt-5 text-lg leading-relaxed md:text-xl">
            {TOWNS} only. I&apos;m Ivan, a window and door installer with a year of install work behind me. Small jobs
            on houses, ground floor, same-size openings.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${CLIENT_PHONE}`}
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-accent-ink transition-transform duration-150 active:scale-[0.97]"
            >
              Call or text {CLIENT_PHONE_DISPLAY}
            </a>
            <a
              href={mailto}
              className="inline-flex h-12 items-center justify-center rounded-full bg-ink/[0.07] px-6 font-semibold text-ink transition-transform duration-150 hover:bg-ink/[0.12] active:scale-[0.97]"
            >
              Email me
            </a>
          </div>

          <section className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">What I do</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
              <li>Replace windows and doors in the same opening and size: you buy the unit, or I order it for you</li>
              <li>Entry, patio and interior doors</li>
              <li>Insulate, seal and finish the trim</li>
              <li>Replace broken or foggy glass; fix windows that stick or won&apos;t lock</li>
            </ul>
            <p className="mt-4 leading-relaxed text-muted">
              I don&apos;t do new or bigger openings or upper floors. I bring my own tools and clean up after.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Prices</h2>
            <p className="mt-2 text-muted">Labour, plus HST.</p>
            <dl className="mt-5 rounded-2xl bg-surface p-5 md:p-6">
              {prices.map(([what, price]) => (
                <div key={what} className="flex flex-col gap-1 py-2 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="leading-relaxed">{what}</dt>
                  <dd className="font-semibold tabular-nums sm:text-right">{price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-lg leading-relaxed">
              Send a photo of the window or door, its size and your town, and I&apos;ll confirm the price:{' '}
              <a href={`tel:${CLIENT_PHONE}`} className="font-semibold text-accent underline-offset-4 hover:underline">
                {CLIENT_PHONE_DISPLAY}
              </a>
              .
            </p>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">My own work</h2>
            <p className="mt-2 leading-relaxed text-muted">
              House framing I did in 2025. Before-and-after photos of window jobs will go here after the first jobs.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 md:gap-4">
              {photos.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
              ))}
            </div>
          </section>

          <p className="mt-14 leading-relaxed text-muted">
            Hiring an installer, or need an AI video for your business? See the{' '}
            <Link to="/" className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
              home page
            </Link>
            .
          </p>
        </article>
      </main>
    </div>
  )
}
