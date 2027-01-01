import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const features = [
  {
    number: '01',
    title: 'Projects with clear ownership',
    text: 'Bring the right people into each project, with roles that make responsibilities clear.',
    icon: 'people',
  },
  {
    number: '02',
    title: 'Tasks with the details attached',
    text: 'Keep assignees, priorities, due dates and discussion together where the work happens.',
    icon: 'check',
  },
  {
    number: '03',
    title: 'A useful view of what’s next',
    text: 'See open, overdue and completed work without digging through every project.',
    icon: 'overview',
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
    >
      {diagonal ? (
        <path
          d="M5.5 14.5 14 6m0 0H7m7 0v7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M3.5 10h12m0 0-4.5-4.5M15.5 10 11 14.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

function BrandMark() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#193d34] text-[#d8ef83]">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
        <path
          d="M5 12.5 9.2 17 19 7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const [visible, setVisible] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    if (elementRef.current) observer.observe(elementRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={elementRef}
      className={`home-reveal ${visible ? 'home-reveal-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const tasks = [
  {
    title: 'Confirm supplier delivery',
    person: 'AH',
    color: 'bg-[#dce8d8] text-[#365344]',
    priority: 'High',
    priorityClass: 'bg-[#f6e4d9] text-[#9c4f31]',
  },
  {
    title: 'Review weekly stock count',
    person: 'SK',
    color: 'bg-[#e4e2ef] text-[#5c577a]',
    priority: 'Normal',
    priorityClass: 'bg-[#eceee6] text-[#59624c]',
  },
  {
    title: 'Share route plan with team',
    person: 'RM',
    color: 'bg-[#f1e3c9] text-[#806333]',
    priority: 'Low',
    priorityClass: 'bg-[#f2efe8] text-[#77766f]',
  },
]

export default function Home() {
  const { user } = useAuth()
  const actionHref = user ? '/dashboard' : '/register'
  const actionLabel = user ? 'Open your dashboard' : 'Get started'

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f6f1] text-[#202923]">
      <style>{`
        .home-reveal {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 560ms ease, transform 560ms cubic-bezier(.2,.7,.25,1);
          transition-delay: var(--reveal-delay, 0ms);
        }
        .home-reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .home-board {
          transform: perspective(1400px) rotateY(-5deg) rotateX(2deg);
          transform-origin: center;
          transition: transform 500ms cubic-bezier(.2,.7,.25,1);
        }
        .home-board:hover {
          transform: perspective(1400px) rotateY(-2deg) rotateX(0deg) translateY(-3px);
        }
        @media (max-width: 767px) {
          .home-board { transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .home-reveal, .home-board { transition: none; transform: none; }
        }
      `}</style>

      <header className="relative z-10 border-b border-[#e8e7df]">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
        >
          <Link to="/" aria-label="TaskFlow home" className="inline-flex items-center gap-2.5">
            <BrandMark />
            <span className="text-[17px] font-semibold tracking-[-0.04em]">TaskFlow</span>
          </Link>

          <div className="hidden items-center gap-8 text-[13px] font-medium text-[#646b64] sm:flex">
            <a href="#features" className="transition-colors hover:text-[#202923]">
              What it does
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-[#202923]">
              How it works
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to={user ? '/dashboard' : '/login'}
              className="text-[13px] font-medium text-[#515a52] transition-colors hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#577f55]"
            >
              {user ? 'Dashboard' : 'Log in'}
            </Link>
            <Link
              to={actionHref}
              className="hidden rounded-full bg-[#193d34] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#285446] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] sm:inline-flex"
            >
              {user ? 'Open app' : 'Get started'}
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 lg:px-12 lg:pb-28 lg:pt-24">
          <div className="max-w-xl">
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#617554]">
                <span className="h-2 w-2 rounded-full bg-[#91a95a]" />
                A steadier way to get work done
              </p>

              <h1 className="max-w-[11ch] text-[clamp(3.2rem,7vw,5.65rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-[#202923]">
                Make room for the work that matters.
              </h1>

              <p className="mt-6 max-w-md text-[16px] leading-7 text-[#687169] sm:text-[17px]">
                Keep projects, tasks and people moving in the same direction—with a clear view of what needs attention.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={actionHref}
                  className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#193d34] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#285446] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#577f55]"
                >
                  {actionLabel}
                  <ArrowIcon />
                </Link>

                <a
                  href="#features"
                  className="inline-flex min-h-12 items-center text-[13px] font-semibold text-[#46534a] underline decoration-[#c9cec4] underline-offset-4 transition-colors hover:text-[#193d34]"
                >
                  Take a closer look
                </a>
              </div>

              <p className="mt-7 text-[11px] font-medium tracking-[0.02em] text-[#858b82]">
                Projects · Tasks · Team updates
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative mx-auto w-full max-w-160">
            <div
              aria-hidden="true"
              className="absolute -right-8 top-8 h-44 w-44 rounded-full bg-[#e8ebd9] sm:-right-12 sm:h-56 sm:w-56"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-8 h-24 w-24 rounded-full border border-[#d9dfcf]"
            />

            <div className="home-board relative rounded-[22px] border border-[#e5e5dc] bg-white p-3 shadow-[0_24px_60px_-34px_rgba(32,41,35,0.28)] sm:rounded-[26px] sm:p-4">
              <div className="flex items-center justify-between border-b border-[#eeeee8] px-2 pb-3 sm:px-3 sm:pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#e8eee2] text-[#536c4b]">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                      <rect x="3.2" y="3.2" width="5.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                      <rect x="11.6" y="3.2" width="5.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                      <rect x="3.2" y="11.6" width="5.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                      <rect x="11.6" y="11.6" width="5.2" height="5.2" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-[#26312a] sm:text-[13px]">
                      Lahore route deliveries
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#8b9088]">
                      Operations · This week
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#f4f5f0] px-2.5 py-1 text-[9px] font-semibold text-[#677163] sm:text-[10px]">
                  Team project
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 px-1 py-3 sm:gap-3 sm:px-2 sm:py-4">
                {[
                  ['12', 'Open tasks'],
                  ['03', 'Due soon'],
                  ['08', 'Completed'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-xl bg-[#f7f7f3] px-3 py-3 sm:px-4 sm:py-3.5">
                    <p className="text-[17px] font-semibold tracking-tighter text-[#26312a] sm:text-[20px]">
                      {value}
                    </p>
                    <p className="mt-1 text-[9px] text-[#82887f] sm:text-[10px]">{label}</p>
                  </div>
                ))}
              </div>

              <div className="px-1 pb-1 sm:px-2 sm:pb-2">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-[#303a32]">Priority tasks</p>
                  <span className="text-[9px] font-medium text-[#8b9088]">View all</span>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#eeeee8]">
                  {tasks.map((task, index) => (
                    <div
                      key={task.title}
                      className={`flex items-center gap-2.5 px-3 py-3 sm:gap-3 sm:px-3.5 ${
                        index < tasks.length - 1 ? 'border-b border-[#eeeee8]' : ''
                      }`}
                    >
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${task.color}`}>
                        {task.person}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[10px] font-medium text-[#424b43] sm:text-[11px]">
                        {task.title}
                      </span>
                      <span className={`shrink-0 rounded-full px-2 py-1 text-[8px] font-semibold sm:text-[9px] ${task.priorityClass}`}>
                        {task.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute -right-3 bottom-14 hidden items-center gap-2 rounded-xl border border-[#e8e8df] bg-white px-3 py-2.5 shadow-[0_12px_30px_-18px_rgba(32,41,35,.35)] sm:flex"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#dce8d8] text-[8px] font-bold text-[#365344]">
                  AH
                </span>
                <span className="text-[10px] font-medium text-[#4c554d]">Task assigned</span>
                <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#8da657]" />
              </div>
            </div>

            <p className="relative mt-4 text-center text-[10px] font-medium tracking-[0.04em] text-[#92968e]">
              A clear picture of the work, at a glance
            </p>
          </Reveal>
        </section>

        <section id="features" className="scroll-mt-10 border-y border-[#e8e7df] bg-[#f1f1e9]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <Reveal className="mb-10 grid gap-4 sm:mb-12 sm:grid-cols-[0.8fr_1.2fr] sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#718064]">
                  Designed around the work
                </p>
                <h2 className="mt-3 max-w-[13ch] text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.065em] text-[#202923]">
                  Less searching. More moving forward.
                </h2>
              </div>
              <p className="max-w-md text-[14px] leading-6 text-[#687169] sm:justify-self-end">
                The details stay close to the task, so your team can spend less time finding context and more time finishing well.
              </p>
            </Reveal>

            <div className="grid gap-3 md:grid-cols-3">
              {features.map((feature, index) => (
                <Reveal key={feature.number} delay={index * 90}>
                  <article className="group h-full rounded-[18px] border border-[#e3e4da] bg-[#fafaf7] p-5 transition-colors duration-200 hover:border-[#cdd6c3] sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-[#8b9385]">
                        {feature.number}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#e9eee3] text-[#536c4b]">
                        {feature.icon === 'people' && (
                          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
                            <circle cx="7.1" cy="6.2" r="2.4" stroke="currentColor" strokeWidth="1.35" />
                            <path
                              d="M2.9 15.6c.35-2.35 1.7-3.55 4.2-3.55s3.9 1.2 4.25 3.55M12.2 4.2a2.25 2.25 0 0 1 0 4.35m1.1 3.3c2 .25 3.1 1.5 3.35 3.75"
                              stroke="currentColor"
                              strokeWidth="1.35"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                        {feature.icon === 'check' && (
                          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
                            <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="3.2" stroke="currentColor" strokeWidth="1.35" />
                            <path
                              d="m6.5 10.1 2.2 2.2 4.9-4.9"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        {feature.icon === 'overview' && (
                          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
                            <path
                              d="M3 15.8h14M4.4 12.7l3.2-3.2 2.5 2.1 5.5-5.4"
                              stroke="currentColor"
                              strokeWidth="1.45"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M11.8 6.2h3.8V10"
                              stroke="currentColor"
                              strokeWidth="1.45"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                    </div>

                    <h3 className="mt-7 text-[16px] font-semibold tracking-[-0.035em] text-[#29332b]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#747b73]">
                      {feature.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-10">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.9fr_1.1fr] md:items-center lg:px-12 lg:py-24">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#718064]">
                A calmer daily rhythm
              </p>
              <h2 className="mt-3 max-w-[12ch] text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.065em] text-[#202923]">
                From “who’s on this?” to everyone in sync.
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-7 text-[#687169]">
                Give each task an owner and a next step. Keep the conversation with the work. Check the dashboard when the team needs a wider view.
              </p>
              <Link
                to={actionHref}
                className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#31523d] underline decoration-[#bfc9b7] underline-offset-4 hover:text-[#193d34]"
              >
                {user ? 'Go to your dashboard' : 'Start organising your work'}
                <ArrowIcon />
              </Link>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[20px] border border-[#e6e6dc] bg-white p-5 shadow-[0_18px_50px_-38px_rgba(32,41,35,0.25)] sm:p-7">
                <div className="flex items-center justify-between border-b border-[#efefe9] pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8b9088]">
                      How the work flows
                    </p>
                    <p className="mt-1 text-[15px] font-semibold tracking-[-0.03em] text-[#29332b]">
                      A simple shared picture
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf1e7] text-[#627555]">
                    <ArrowIcon diagonal />
                  </span>
                </div>

                <ol className="mt-2">
                  {[
                    ['Set the direction', 'Create a project and bring in the people involved.'],
                    ['Make the next step clear', 'Add tasks, owners, priority and due dates.'],
                    ['Stay in the loop', 'Follow progress, comments and the work that needs attention.'],
                  ].map(([title, text], index) => (
                    <li
                      key={title}
                      className="flex gap-4 border-b border-[#efefe9] py-4 last:border-0 last:pb-1"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e4e8dc] text-[10px] font-semibold text-[#718064]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-[12px] font-semibold text-[#354037]">{title}</h3>
                        <p className="mt-1 text-[11px] leading-5 text-[#7b8179]">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
          <Reveal>
            <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[22px] bg-[#193d34] px-6 py-9 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-11">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#c3d5a0]">
                  Make the next week clearer
                </p>
                <h2 className="mt-2 max-w-[16ch] text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]">
                  Give good work a little more room.
                </h2>
              </div>
              <Link
                to={actionHref}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#d8ef83] px-5 text-[12px] font-semibold text-[#243627] transition-colors hover:bg-[#e3f4a5] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:self-center"
              >
                {actionLabel}
                <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[#e8e7df]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-[11px] text-[#7d847b] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <Link to="/" aria-label="TaskFlow home" className="inline-flex items-center gap-2">
            <BrandMark />
            <span className="font-semibold tracking-[-0.03em] text-[#354037]">TaskFlow</span>
          </Link>

          <p>Thoughtful tools for work that moves forward.</p>
          <p>Developed & Designed by Raheel Hassan</p>

          <a
            href="https://github.com/raheelhassangit/Task_Flow"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#5a665b] transition-colors hover:text-[#193d34]"
          >
            View on GitHub
            <ArrowIcon diagonal />
          </a>
        </div>
      </footer>
    </div>
  )
}