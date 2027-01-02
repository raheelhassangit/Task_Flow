import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import NotificationBell from './NotificationBell'

const linkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55] ${
    isActive
      ? 'bg-[#e9eee3] text-[#31523d]'
      : 'text-[#687169] hover:bg-[#f2f3ed] hover:text-[#202923]'
  }`

function BrandMark() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#193d34] text-[#d8ef83]">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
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

export default function Layout() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-[#f7f6f1] text-[#202923]">
      <header className="border-b border-[#e8e7df] bg-[#f7f6f1]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3 sm:flex-nowrap sm:px-8 lg:px-12">
          <Link to="/dashboard" className="inline-flex shrink-0 items-center gap-2.5">
            <BrandMark />
            <span className="text-[15px] font-semibold tracking-[-0.04em]">TaskFlow</span>
          </Link>

          <nav aria-label="Workspace navigation" className="order-3 flex w-full gap-1 sm:order-none sm:ml-6 sm:w-auto">
            <NavLink to="/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/projects" className={linkClass}>
              Projects
            </NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <NotificationBell />
            <Link
              to="/profile"
              className="hidden max-w-40 truncate text-[11px] font-medium text-[#687169] hover:text-[#193d34] sm:inline"
            >
              {user.first_name || user.email}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-[#dfe2d8] bg-white px-3 py-2 text-[10px] font-semibold text-[#59645a] transition-colors hover:bg-[#f2f3ed] hover:text-[#202923] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55]"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
        <Outlet />
      </main>
    </div>
  )
}