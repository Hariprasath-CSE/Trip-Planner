import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/trips'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(form)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="auth-shell pt-32">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 md:grid-cols-[1fr_1.05fr] dark:bg-slate-950 dark:ring-white/10">
        <div className="relative hidden min-h-[560px] md:block">
          <img
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=85"
            alt="Traveler overlooking a destination"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-teal-200">Welcome back</p>
            <h1 className="mt-3 text-4xl font-black">Continue planning your next journey.</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 sm:p-10">
          <p className="eyebrow">Login</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">Access your account</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Sign in to save trips, review your shortlist, and keep planning.
          </p>

          {error && <div className="mt-6 rounded-2xl bg-rose-50 p-4 font-bold text-rose-700">{error}</div>}

          <div className="mt-8 grid gap-5">
            <label>
              <span className="form-label">Email</span>
              <input
                className="form-input"
                type="email"
                value={form.email}
                onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              <span className="form-label">Password</span>
              <input
                className="form-input"
                type="password"
                value={form.password}
                onChange={(event) => setForm((value) => ({ ...value, password: event.target.value }))}
                placeholder="Enter your password"
                required
              />
            </label>
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-8 w-full py-3 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p className="mt-6 text-center font-semibold text-slate-600 dark:text-slate-300">
            New to Trip Planner?{' '}
            <Link to="/register" className="font-black text-teal-700 underline underline-offset-4 dark:text-teal-300">
              Register
            </Link>
          </p>
        </form>
      </section>
    </motion.main>
  )
}

export default Login
