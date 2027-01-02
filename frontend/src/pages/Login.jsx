import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { parseError } from '../api/errors'
import Field from '../components/Field'

function BrandMark() {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#193d34] text-[#d8ef83]">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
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

function EyeIcon({ visible }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      {visible ? (
        <>
          <path
            d="M2.5 10s2.7-4.5 7.5-4.5 7.5 4.5 7.5 4.5-2.7 4.5-7.5 4.5S2.5 10 2.5 10Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.4" />
        </>
      ) : (
        <>
          <path
            d="M3 3l14 14M8.6 5.7A8.8 8.8 0 0 1 10 5.5c4.8 0 7.5 4.5 7.5 4.5a11 11 0 0 1-2.1 2.6M6.1 6.2C3.8 7.5 2.5 10 2.5 10s2.7 4.5 7.5 4.5c.8 0 1.6-.2 2.2-.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  )
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from ?? '/dashboard'

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState({ message: '', fields: {} })
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const set = (key) => (e) => {
    const value = e.target.value
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError({ message: '', fields: {} })

    try {
      await login(form.email, form.password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(parseError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f6f1] text-[#202923]">
      <style>{`
        .login-orbit {
          animation: login-drift 10s ease-in-out infinite alternate;
        }
        @keyframes login-drift {
          from { transform: translate3d(0, 0, 0) rotate(-5deg); }
          to { transform: translate3d(0, -7px, 0) rotate(-2deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .login-orbit { animation: none; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#e8ebd9] sm:-right-20 sm:-top-36 sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-32 h-96 w-96 rounded-full border border-[#dce2d3]"
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link to="/" aria-label="TaskFlow home" className="inline-flex items-center gap-2.5">
          <BrandMark />
          <span className="text-[17px] font-semibold tracking-[-0.04em]">TaskFlow</span>
        </Link>

        {/* <p className="text-[13px] text-[#747b73]">
          New to TaskFlow?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#31523d] underline decoration-[#bfc9b7] underline-offset-4 hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#577f55]"
          >
            Create an account
          </Link>
        </p> */}
      </header>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-12 px-5 pb-12 pt-6 sm:px-8 md:gap-16 lg:grid-cols-[1fr_0.9fr] lg:px-12 lg:pb-16">
        <section className="hidden max-w-xl lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#718064]">
            Welcome back
          </p>

          <h1 className="mt-4 max-w-[11ch] text-[clamp(3rem,5.5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.075em]">
            Pick up where your team left off.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#687169]">
            Your projects, task owners and next steps are right where you left them.
          </p>

          <div className="relative mt-10 h-52 max-w-md">
            <div
              aria-hidden="true"
              className="login-orbit absolute left-12 top-5 h-36 w-56 rounded-[22px] border border-[#dfe3d8] bg-white shadow-[0_22px_45px_-30px_rgba(32,41,35,.35)]"
            >
              <div className="border-b border-[#efefe9] px-4 py-3">
                <span className="block h-2 w-24 rounded-full bg-[#dfe6d7]" />
                <span className="mt-2 block h-1.5 w-14 rounded-full bg-[#eff0eb]" />
              </div>
              <div className="space-y-2.5 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full bg-[#e8eee2]" />
                  <span className="h-1.5 w-28 rounded-full bg-[#e9ebe5]" />
                  <span className="ml-auto h-4 w-10 rounded-full bg-[#f6e4d9]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full bg-[#f1e3c9]" />
                  <span className="h-1.5 w-24 rounded-full bg-[#e9ebe5]" />
                  <span className="ml-auto h-4 w-10 rounded-full bg-[#eceee6]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full bg-[#e4e2ef]" />
                  <span className="h-1.5 w-20 rounded-full bg-[#e9ebe5]" />
                  <span className="ml-auto h-4 w-10 rounded-full bg-[#f2efe8]" />
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute left-0 top-16 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e3e5dc] bg-[#f7f6f1] text-[#617554] shadow-sm"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="m5 12.5 4.2 4.2L19 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              aria-hidden="true"
              className="absolute right-4 top-0 flex items-center gap-2 rounded-xl border border-[#e8e8df] bg-white px-3 py-2 shadow-[0_12px_30px_-18px_rgba(32,41,35,.35)]"
            >
              <span className="h-2 w-2 rounded-full bg-[#8da657]" />
              <span className="text-[10px] font-medium text-[#59645a]">Your team is in sync</span>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-lg">
          <div className="rounded-[22px] border border-[#e6e6dc] bg-white p-5 shadow-[0_24px_60px_-40px_rgba(32,41,35,0.28)] sm:rounded-[26px] sm:p-8">
            <div className="mb-7">
              <div className="mb-5 lg:hidden">
                <BrandMark />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#718064]">
                Your workspace awaits
              </p>
              <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.055em] text-[#202923] sm:text-[32px]">
                Log in to TaskFlow
              </h2>
              <p className="mt-2 text-[13px] leading-6 text-[#747b73]">
                Sign in to get back to your projects and tasks.
              </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              {error.message && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#f0d4c9] bg-[#fff6f1] px-3.5 py-3 text-[12px] leading-5 text-[#934a31]"
                >
                  {error.message}
                </p>
              )}

              <Field
                variant="brand"
                label="Email"
                type="email"
                value={form.email}
                onChange={set('email')}
                error={error.fields.email}
                autoComplete="email"
                required
              />

              <div className="relative">
                <Field
                  variant="brand"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  error={error.fields.password}
                  autoComplete="current-password"
                  inputClassName="pr-16"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={`${showPassword ? 'Hide' : 'Show'} password`}
                  aria-pressed={showPassword}
                  className="absolute bottom-2.25 right-3 inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] font-semibold text-[#66745f] hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55]"
                >
                  <EyeIcon visible={showPassword} />
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-[12px] font-medium text-[#536c4b] underline decoration-[#c9d1c1] underline-offset-4 hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#577f55]"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#193d34] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#285446] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#577f55] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-none"
                    />
                    Logging in…
                  </>
                ) : (
                  <>
                    Log in
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                      <path
                        d="M3.5 10h12m0 0L11 5.5m4.5 4.5L11 14.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-[12px] text-[#747b73]">
              No account yet?{' '}
              <Link
                to="/register"
                className="font-semibold text-[#31523d] underline decoration-[#bfc9b7] underline-offset-4 hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#577f55]"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}