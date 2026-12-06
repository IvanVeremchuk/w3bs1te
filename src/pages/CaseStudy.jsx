import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { EMAIL } from '../constants/contact'

// Marketing case study for job applications and clients. Every number is quoted from Pulse Dispatch's own
// tracker (~/Projects/pulse-dispatch/docs/TASKS.md, LESSONS.md and docs/archive/), which records the
// platform reports (Instagram, Google Search Console, the site's visit counter). Each row says when it
// was counted. Never round up and never add a number that isn't in those files.
const CHECKED = 'December 5, 2026'

const results = [
  {
    channel: 'Instagram reels',
    done: '18 posts by Nov 27 (reels and a few pictures), posted on a schedule',
    result:
      'Best: a story reel (Nov 22), 419 views and 12 likes. History-fact reels 10–180 views; a tips series 12–17; picture posts 1 view. 0 saves and 0 shares (Nov 27). 5 followers (Dec 5).',
  },
  {
    channel: 'Google search',
    done: 'Website with a sitemap, Google Search Console and Bing Webmaster Tools',
    result: '47 impressions, 0 clicks, average position 66 (28 days, counted Nov 29).',
  },
  {
    channel: 'Website',
    done: 'Privacy-first visit counter (no cookies)',
    result: '260 page views from 85 visitor-days, Nov 8–29.',
  },
  {
    channel: 'Instagram outreach',
    done: '315 local businesses on the lead list (Nov 26); follow first, message later',
    result:
      'About 20 messages with a demo link (Nov 23–29): 0 replies and 0 demo-page visits. Question-first messages since Nov 30: 0 replies as of Dec 5.',
  },
  {
    channel: 'Facebook',
    done: 'Every Instagram reel copied to the Facebook Page automatically',
    result: '0 views: the Page has 0 followers, so Facebook shows the posts to no one (Nov 29).',
  },
  {
    channel: 'Kijiji',
    done: 'One listing bundling all services, $6.72 (Nov 22)',
    result: '56 views in the first 7 days, 0 messages (Nov 29).',
  },
]

const changes = [
  'Stopped picture posts and a tips series after two weeks of data and moved the schedule to story reels, the only format with real reach.',
  'Cut daily follows in half when the tracker showed 70 businesses still waiting for a message: more follows were only building a backlog.',
  'The demo links in messages got no clicks, so since Nov 30 the first message is a single question with no link. First count: Dec 7.',
  'Pages are indexed but rank around position 66, so the next step is mentions on other sites (directories, LinkedIn, YouTube), not more pages.',
]

const skills = [
  'Content calendar and scheduled posting',
  'Short-form video: scripting, AI video, captions, editing',
  'Google Search Console, Google Analytics 4, Bing Webmaster Tools',
  'Lead lists and a tracked outreach funnel',
  'Meta (Instagram and Facebook) API automation',
  'Honest reporting, including what didn’t work',
]

export default function CaseStudy() {
  useEffect(() => {
    document.title = 'Marketing case study: Pulse Dispatch | Ivan Veremchuk'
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
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Marketing case study</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Marketing a new AI product for under $31: what I did and what the numbers say
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Pulse Dispatch is my own product: an AI receptionist that answers missed calls for small trade businesses
            in the Toronto area and texts the job to the owner. I built it and did all of its marketing myself, from
            October to December 2026. Page updated {CHECKED}; each number says when it was counted, from Instagram,
            Google Search Console and the site&apos;s own visit counter.
          </p>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">The goal</h2>
            <p className="mt-3 leading-relaxed">
              Get the first local businesses to try the product for free, using mostly free channels: social media,
              search, listings and direct messages. Money spent on this marketing, from my own tracker: AI video ($11.33 for a
              3-part drama, about $2.77 for a short ad and about $10 for the tries on a phone-test reel) and $6.72 for one
              classifieds listing. That is under $31. The server, phone line and AI call costs of running the product are
              not counted here.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">What I did and what happened</h2>
            <div className="mt-5 overflow-x-auto rounded-2xl ring-1 ring-line">
              <table className="w-full min-w-[560px] text-left text-sm md:text-base">
                <thead className="bg-surface">
                  <tr>
                    <th className="p-3 font-semibold">Channel</th>
                    <th className="p-3 font-semibold">What I did</th>
                    <th className="p-3 font-semibold">Measured result</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={r.channel} className="border-t border-line align-top">
                      <td className="p-3 font-medium">{r.channel}</td>
                      <td className="p-3 text-muted">{r.done}</td>
                      <td className="p-3">{r.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">What the data changed</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed">
              {changes.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">What isn&apos;t proven yet</h2>
            <p className="mt-3 leading-relaxed">
              As of {CHECKED}: 0 paying clients and 0 free trials. The goal right now is the first 3 local businesses
              on a free 2-week trial. Reels reach people, but mostly outside the Toronto area, so they build
              credibility, not leads. The question-first message test started Nov 30; I&apos;ll update this page with
              the result, good or bad.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">Skills this shows</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {skills.map((s) => (
                <li key={s} className="rounded-xl bg-surface p-4 ring-1 ring-line">
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 rounded-2xl bg-surface p-6 ring-1 ring-line">
            <p className="leading-relaxed">
              Hear the product: call <span className="font-semibold">(289) 914-3787</span> and pretend you&apos;re a
              customer. More at{' '}
              <a href="https://www.pulsedispatchai.com/" className="font-medium underline-offset-4 hover:text-accent hover:underline">
                pulsedispatchai.com
              </a>
              . Questions or a role to talk about:{' '}
              <a href={`mailto:${EMAIL}?subject=Your%20marketing%20case%20study`} className="font-medium underline-offset-4 hover:text-accent hover:underline">
                {EMAIL}
              </a>
            </p>
          </section>
        </article>
      </main>
    </div>
  )
}
