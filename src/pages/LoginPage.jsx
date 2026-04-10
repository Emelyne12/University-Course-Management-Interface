import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function LoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/dashboard'

  const [credentials, setCredentials] = useState({
    email: 'admin@example.com',
    password: 'adminpassword123',
  })

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const success = await login(credentials.email, credentials.password)

    if (success) {
      navigate(from, { replace: true })
    }
  }

  function handleChange(event) {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(34,211,238,0.24),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.26),transparent_40%),radial-gradient(circle_at_50%_100%,rgba(234,179,8,0.22),transparent_35%)]" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center">
        <section className="grid w-full overflow-hidden rounded-3xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl md:grid-cols-2">
          <div className="hidden bg-slate-900/30 p-10 md:flex md:flex-col md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">
                University Supervisor Portal
              </p>
              <h1 className="mt-4 font-display text-4xl leading-tight text-white">
                Manage curriculum with confidence.
              </h1>
            </div>
            <p className="text-sm text-slate-200/90">
              Secure sign-in gives you access to courses, updates, and academic
              catalog operations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 md:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-700">
                Sign in
              </p>
              <h2 className="mt-2 font-display text-3xl text-slate-900">
                Supervisor Login
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Use your assigned supervisor credentials to continue.
              </p>
            </div>

            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Email
              <input
                required
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                className="rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-cyan-600"
              />
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Password
              <input
                required
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                className="rounded-xl border border-slate-300 px-4 py-2.5 outline-none transition focus:border-cyan-600"
              />
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? 'Signing in...' : 'Access Dashboard'}
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default LoginPage
