import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const features = [
  ['Projects and roles', 'Invite your team as admins or members and control who can change what.'],
  ['Tasks that stay clear', 'Set an assignee, priority, status and due date for every task.'],
  ['Notifications', 'Get notified about assignments and comments, with emails for new assignments.'],
  ['Dashboard', 'See open, overdue and completed work at a glance.'],
]

const sample = [
  ['Collect payment from Gulberg retailers', 'High', 'bg-red-50 text-red-700'],
  ['Plan Monday delivery route', 'Medium', 'bg-amber-50 text-amber-700'],
  ['Update stock count', 'Low', 'bg-slate-100 text-slate-600'],
]

const primary = 'rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700'
const secondary = 'rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <span className="text-lg font-semibold text-indigo-600">TaskFlow</span>
        <Link to={user ? '/dashboard' : '/login'} className="text-sm font-medium text-slate-600 hover:text-slate-900">
          {user ? 'Dashboard' : 'Log in'}
        </Link>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        <section className="py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Keep your team’s work moving</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Organise projects, assign tasks and see what is overdue, all in one place.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {user ? (
              <Link to="/dashboard" className={primary}>Open dashboard</Link>
            ) : (
              <>
                <Link to="/register" className={primary}>Get started</Link>
                <Link to="/login" className={secondary}>Log in</Link>
              </>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-xl rounded-xl bg-white p-4 shadow">
          <p className="mb-2 text-sm font-semibold">Lahore route deliveries</p>
          <ul className="divide-y divide-slate-100">
            {sample.map(([title, priority, color]) => (
              <li key={title} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span>{title}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>{priority}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-4 py-16 sm:grid-cols-2">
          {features.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        <a href="https://github.com/raheelhassangit/Task_Flow" className="hover:text-slate-900">View on GitHub</a>
      </footer>
    </div>
  )
}