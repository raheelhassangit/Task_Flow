import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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

function PasswordToggle({ visible, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${visible ? 'Hide' : 'Show'} ${label}`}
      aria-pressed={visible}
      className="absolute bottom-2.25 right-3 inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] font-semibold text-[#66745f] hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577f55]"
    >
      <EyeIcon visible={visible} />
      {visible ? 'Hide' : 'Show'}
    </button>
  )
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm_password: '',
  })
  const [error, setError] = useState({ message: '', fields: {} })
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const set = (key) => (e) => {
    const value = e.target.value
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError({ message: '', fields: {} })

    if (form.password !== form.confirm_password) {
      setError({
        message: 'The passwords do not match. Please check them and try again.',
        fields: { confirm_password: 'Enter the same password in both fields.' },
      })
      return
    }

    setBusy(true)

    try {
      const { confirm_password, ...registrationData } = form
      await register(registrationData)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(parseError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f6f1] text-[#202923]">
      <style>{`
        .register-orbit {
          animation: register-drift 10s ease-in-out infinite alternate;
        }
        @keyframes register-drift {
          from { transform: translate3d(0, 0, 0) rotate(-7deg); }
          to { transform: translate3d(0, -8px, 0) rotate(-4deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .register-orbit { animation: none; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#e8ebd9] sm:-right-20 sm:-top-36 sm:h-112 sm:w-md"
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
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#31523d] underline decoration-[#bfc9b7] underline-offset-4 hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#577f55]"
          >
            Log in
          </Link>
        </p> */}
      </header>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-12 px-5 pb-12 pt-6 sm:px-8 md:gap-16 lg:grid-cols-[1fr_0.9fr] lg:px-12 lg:pb-16">
        <section className="hidden max-w-xl lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#718064]">
            A steadier way to work together
          </p>

          <h1 className="mt-4 max-w-[11ch] text-[clamp(3rem,5.5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.075em]">
            Start with a clearer picture.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-7 text-[#687169]">
            Create your account and bring projects, tasks and team updates into one shared space.
          </p>

          <div className="mt-9 space-y-3">
            {[
              ['01', 'Bring your work together'],
              ['02', 'Give every task an owner'],
              ['03', 'Keep the next step visible'],
            ].map(([number, label]) => (
              <div key={number} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dfe4d7] text-[9px] font-semibold text-[#718064]">
                  {number}
                </span>
                <span className="text-[12px] font-medium text-[#59645a]">{label}</span>
              </div>
            ))}
          </div>

          <div className="relative mt-10 h-48 max-w-md">
            <div
              aria-hidden="true"
              className="register-orbit absolute left-12 top-5 h-36 w-56 rounded-[22px] border border-[#dfe3d8] bg-white shadow-[0_22px_45px_-30px_rgba(32,41,35,.35)]"
            >
              <div className="border-b border-[#efefe9] px-4 py-3">
                <span className="block h-2 w-24 rounded-full bg-[#dfe6d7]" />
                <span className="mt-2 block h-1.5 w-14 rounded-full bg-[#eff0eb]" />
              </div>
              <div className="space-y-2.5 px-4 py-3">
                {['bg-[#f6e4d9]', 'bg-[#eceee6]', 'bg-[#f2efe8]'].map((color, index) => (
                  <div key={color} className="flex items-center gap-2">
                    <span className={`h-4 w-4 rounded-full ${index === 0 ? 'bg-[#e8eee2]' : index === 1 ? 'bg-[#f1e3c9]' : 'bg-[#e4e2ef]'}`} />
                    <span className="h-1.5 w-24 rounded-full bg-[#e9ebe5]" />
                    <span className={`ml-auto h-4 w-10 rounded-full ${color}`} />
                  </div>
                ))}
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
              <span className="text-[10px] font-medium text-[#59645a]">Work, in one place</span>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-117.5">
          <div className="rounded-[22px] border border-[#e6e6dc] bg-white p-5 shadow-[0_24px_60px_-40px_rgba(32,41,35,0.28)] sm:rounded-[26px] sm:p-8">
            <div className="mb-7">
              <div className="mb-5 lg:hidden">
                <BrandMark />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#718064]">
                Get started
              </p>
              <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.055em] text-[#202923] sm:text-[32px]">
                Create your account
              </h2>
              <p className="mt-2 text-[13px] leading-6 text-[#747b73]">
                Set up your details to get your team moving.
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  variant="brand"
                  label="First name"
                  value={form.first_name}
                  onChange={set('first_name')}
                  error={error.fields.first_name}
                  autoComplete="given-name"
                />
                <Field
                  variant="brand"
                  label="Last name"
                  value={form.last_name}
                  onChange={set('last_name')}
                  error={error.fields.last_name}
                  autoComplete="family-name"
                />
              </div>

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
                  autoComplete="new-password"
                  inputClassName="pr-16"
                  required
                />
                <PasswordToggle
                  visible={showPassword}
                  onClick={() => setShowPassword((current) => !current)}
                  label="password"
                />
              </div>

              <div className="relative">
                <Field
                  variant="brand"
                  label="Confirm password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={form.confirm_password}
                  onChange={set('confirm_password')}
                  error={error.fields.confirm_password}
                  autoComplete="new-password"
                  inputClassName="pr-16"
                  required
                />
                <PasswordToggle
                  visible={showConfirmPassword}
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  label="confirmation password"
                />
              </div>

              <p className="pt-1 text-[11px] leading-5 text-[#7d847b]">
                By creating an account, you agree to our Privacy Policy and Terms of Service.
              </p>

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
                    Creating your account…
                  </>
                ) : (
                  <>
                    Create account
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
              Already registered?{' '}
              <Link
                to="/login"
                className="font-semibold text-[#31523d] underline decoration-[#bfc9b7] underline-offset-4 hover:text-[#193d34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#577f55]"
              >
                Log in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}