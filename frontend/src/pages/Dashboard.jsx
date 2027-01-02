import { useState } from 'react'
import { Link } from 'react-router-dom'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'

const PAGE_SIZE = 10

const CHIPS = [
  ['overdue', 'Overdue', { overdue: true }],
  ['todo', 'To do', { status: 'todo' }],
  ['in_progress', 'In progress', { status: 'in_progress' }],
  ['done', 'Done', { status: 'done' }],
]

const statusLabels = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done',
}

const statusStyles = {
  todo: 'bg-[#f2efe8] text-[#77766f]',
  in_progress: 'bg-[#e8eee2] text-[#536c4b]',
  done: 'bg-[#edf1e7] text-[#647453]',
}

const priorityStyles = {
  high: 'bg-[#f6e4d9] text-[#9c4f31]',
  medium: 'bg-[#f1e9d5] text-[#84682e]',
  low: 'bg-[#edf0e9] text-[#65705f]',
}

function MetricCard({ label, value, detail, accent = 'text-[#29332b]' }) {
  return (
    <article className="rounded-2xl border border-[#e6e6dc] bg-white p-4 shadow-[0_12px_30px_-26px_rgba(32,41,35,.3)] sm:p-5">
      <p className="text-[11px] font-medium text-[#7d847b]">{label}</p>
      <p className={`mt-2 text-[28px] font-semibold leading-none tracking-[-0.05em] ${accent}`}>
        {value}
      </p>
      {detail && <p className="mt-2 text-[10px] text-[#92968e]">{detail}</p>}
    </article>
  )
}

function StatusPill({ status }) {
  const label = statusLabels[status] || status.replaceAll('_', ' ')
  const style = statusStyles[status] || 'bg-[#f2efe8] text-[#77766f]'

  return (
    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${style}`}>
      {label}
    </span>
  )
}

function PriorityPill({ priority }) {
  const key = String(priority || '').toLowerCase()
  const style = priorityStyles[key] || 'bg-[#f2efe8] text-[#77766f]'

  return (
    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${style}`}>
      {priority}
    </span>
  )
}

function TaskCard({ task, today }) {
  const overdue = task.due_date && task.due_date < today && task.status !== 'done'

  return (
    <Link
      to={`/tasks/${task.id}`}
      className="group flex flex-wrap items-center gap-3 rounded-2xl border border-[#e9e9e1] bg-white px-3.5 py-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-[#d5ddcd] hover:shadow-[0_14px_32px_-24px_rgba(32,41,35,.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] sm:flex-nowrap sm:px-4"
    >
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[12px] font-semibold text-[#354037] ${task.status === 'done' ? 'line-through opacity-50' : ''}`}>
          {task.title}
        </span>
        <span className="mt-1 block truncate text-[10px] text-[#92968e]">
          {task.project?.name || 'Project'}
        </span>
      </span>

      <StatusPill status={task.status} />
      <PriorityPill priority={task.priority} />

      <span className={`w-28 shrink-0 text-[10px] ${overdue ? 'font-semibold text-[#a24f37]' : 'text-[#7d847b]'}`}>
        {task.due_date ? `${overdue ? 'Overdue · ' : ''}${task.due_date}` : 'No due date'}
      </span>

      <span className="shrink-0 text-[10px] text-[#858b82]">
        {task.comment_count} comments
      </span>
    </Link>
  )
}

function MyTasks() {
  const [chip, setChip] = useState('todo')
  const [page, setPage] = useState(1)
  const today = new Date().toLocaleDateString('en-CA')

  const filter = CHIPS.find(([key]) => key === chip)[2]
  const params = {
    ...filter,
    page,
    page_size: PAGE_SIZE,
    ordering: chip === 'done' ? '-created_at' : 'due_date,id',
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['tasks', 'my', params],
    queryFn: () => api.get('tasks/my/', { params }).then((response) => response.data),
    placeholderData: keepPreviousData,
  })

  const totalPages = data ? Math.max(1, Math.ceil(data.count / PAGE_SIZE)) : 1

  return (
    <section className="rounded-2xl border border-[#e6e6dc] bg-[#f1f1e9] p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#718064]">
            Your work
          </p>
          <h2 className="mt-1 text-[18px] font-semibold tracking-[-0.04em] text-[#29332b]">
            My tasks
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5" aria-label="Filter tasks">
          {CHIPS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={chip === key}
              onClick={() => {
                setChip(key)
                setPage(1)
              }}
              className={`rounded-full px-3 py-2 text-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] ${
                chip === key
                  ? 'bg-[#193d34] text-white'
                  : 'border border-[#e2e3d9] bg-[#fafaf7] text-[#65705f] hover:bg-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {isLoading && (
          <p className="rounded-xl bg-white px-4 py-5 text-center text-[12px] text-[#7d847b]">
            Loading your tasks…
          </p>
        )}

        {isError && (
          <p role="alert" className="rounded-xl border border-[#f0d4c9] bg-[#fff6f1] px-4 py-4 text-[12px] text-[#934a31]">
            Could not load your tasks. Please try again.
          </p>
        )}

        {data?.results.length === 0 && (
          <p className="rounded-xl border border-[#e9e9e1] bg-white px-4 py-7 text-center text-[12px] text-[#7d847b]">
            Nothing here right now.
          </p>
        )}

        {data?.results.map((task) => (
          <TaskCard key={task.id} task={task} today={today} />
        ))}
      </div>

      {data && data.count > PAGE_SIZE && (
        <div className="mt-4 flex items-center justify-center gap-4 text-[11px]">
          <button
            type="button"
            disabled={!data.previous}
            onClick={() => setPage((current) => current - 1)}
            className="rounded-full border border-[#dfe2d8] bg-white px-3 py-2 font-semibold text-[#536c4b] transition-colors hover:bg-[#f9faf6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-[#7d847b]">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={!data.next}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-full border border-[#dfe2d8] bg-white px-3 py-2 font-semibold text-[#536c4b] transition-colors hover:bg-[#f9faf6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}

export default function Dashboard() {
  const { user } = useAuth()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('dashboard/').then((response) => response.data),
  })

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[#e6e6dc] bg-white p-6 text-[13px] text-[#7d847b]">
        Loading your dashboard…
      </div>
    )
  }

  if (isError) {
    return (
      <div role="alert" className="rounded-2xl border border-[#f0d4c9] bg-[#fff6f1] p-5 text-[13px] text-[#934a31]">
        Could not load the dashboard. Please try again.
      </div>
    )
  }

  const { overall, mine, projects } = data
  const greetingName = user.first_name || user.email

  return (
    <div className="space-y-8">
      <style>{`
        .dashboard-project {
          transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
        }
        .dashboard-project:hover {
          transform: perspective(900px) rotateX(1deg) translateY(-2px);
        }
        @media (prefers-reduced-motion: reduce) {
          .dashboard-project { transition: none; }
          .dashboard-project:hover { transform: none; }
        }
      `}</style>

      <section className="relative overflow-hidden rounded-2xl border border-[#e0e5d9] bg-[#eef0e7] px-5 py-6 sm:px-7 sm:py-8">
        <div aria-hidden="true" className="absolute -right-8 -top-12 h-40 w-40 rounded-full border border-[#d7dfcc]" />
        <div aria-hidden="true" className="absolute -right-2 top-8 h-24 w-24 rounded-full bg-[#e3e9d8]" />

        <div className="relative z-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#718064]">
            Your workspace
          </p>
          <h1 className="mt-2 text-[clamp(1.7rem,4vw,2.6rem)] font-semibold leading-tight tracking-[-0.06em] text-[#202923]">
            Hello, {greetingName}
          </h1>
          <p className="mt-2 max-w-xl text-[12px] leading-6 text-[#687169]">
            Here’s a clear view of your tasks and the projects moving forward.
          </p>
          <Link
            to="/projects"
            className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#193d34] px-4 text-[11px] font-semibold text-white transition-colors hover:bg-[#285446] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55]"
          >
            Browse projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="assigned-heading">
        <div className="mb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#718064]">
            Your workload
          </p>
          <h2 id="assigned-heading" className="mt-1 text-[16px] font-semibold tracking-[-0.035em] text-[#29332b]">
            Assigned to me
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <MetricCard label="Open tasks" value={mine.open} detail="Still in progress" />
          <MetricCard
            label="Overdue"
            value={mine.overdue}
            detail="Needs attention"
            accent={mine.overdue ? 'text-[#a24f37]' : 'text-[#29332b]'}
          />
          <MetricCard
            label="Due in 7 days"
            value={mine.due_this_week}
            detail="Coming up next"
            accent="text-[#806333]"
          />
        </div>
      </section>

      <MyTasks />

      <section aria-labelledby="project-stats-heading">
        <div className="mb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#718064]">
            Across your projects
          </p>
          <h2 id="project-stats-heading" className="mt-1 text-[16px] font-semibold tracking-[-0.035em] text-[#29332b]">
            Project overview
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <MetricCard label="Total tasks" value={overall.total} />
          <MetricCard label="To do" value={overall.todo} />
          <MetricCard label="In progress" value={overall.in_progress} accent="text-[#536c4b]" />
          <MetricCard label="Done" value={overall.done} accent="text-[#647453]" />
          <MetricCard
            label="Overdue"
            value={overall.overdue}
            accent={overall.overdue ? 'text-[#a24f37]' : 'text-[#29332b]'}
          />
        </div>
      </section>

      <section aria-labelledby="project-progress-heading">
        <div className="mb-3 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#718064]">
              At a glance
            </p>
            <h2 id="project-progress-heading" className="mt-1 text-[16px] font-semibold tracking-[-0.035em] text-[#29332b]">
              Project progress
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-[11px] font-semibold text-[#536c4b] underline decoration-[#c9d1c1] underline-offset-4 hover:text-[#193d34]"
          >
            All projects
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dfe2d8] bg-white px-5 py-8 text-center">
            <p className="text-[13px] font-semibold text-[#354037]">No projects yet</p>
            <p className="mt-1 text-[11px] text-[#7d847b]">
              Create a project to give your team a shared place to start.
            </p>
            <Link
              to="/projects"
              className="mt-4 inline-flex rounded-full bg-[#193d34] px-4 py-2.5 text-[11px] font-semibold text-white hover:bg-[#285446] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55]"
            >
              Create your first project
            </Link>
          </div>
        ) : (
          <ul className="grid gap-3 lg:grid-cols-2">
            {projects.map((project) => {
              const completion = Math.min(100, Math.max(0, Number(project.completion_rate) || 0))

              return (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.id}`}
                    className="dashboard-project block rounded-2xl border border-[#e6e6dc] bg-white p-4 shadow-[0_12px_30px_-26px_rgba(32,41,35,.3)] hover:border-[#d5ddcd] hover:shadow-[0_16px_36px_-26px_rgba(32,41,35,.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold text-[#354037]">
                          {project.name}
                        </span>
                        <span className="mt-1 block text-[10px] text-[#92968e]">
                          {project.done} of {project.total} tasks complete
                        </span>
                      </span>

                      {project.overdue > 0 && (
                        <span className="shrink-0 rounded-full bg-[#fff1eb] px-2.5 py-1 text-[9px] font-semibold text-[#a24f37]">
                          {project.overdue} overdue
                        </span>
                      )}
                    </div>

                    <div
                      className="mt-4 h-2 overflow-hidden rounded-full bg-[#eff0eb]"
                      role="progressbar"
                      aria-label={`${project.name} completion`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={completion}
                    >
                      <div
                        className="h-full rounded-full bg-[#80945b] transition-[width] duration-500 motion-reduce:transition-none"
                        style={{ width: `${completion}%` }}
                      />
                    </div>

                    <p className="mt-2 text-right text-[10px] font-medium text-[#7d847b]">
                      {Math.round(completion)}% complete
                    </p>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}