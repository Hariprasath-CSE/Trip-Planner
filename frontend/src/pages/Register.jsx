import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await register(form)
      setMessage('Registration successful. Redirecting to login...')
      setTimeout(() => navigate('/login'), 700)
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="auth-shell pt-32">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 md:grid-cols-[1.05fr_1fr] dark:bg-slate-950 dark:ring-white/10">
        <form onSubmit={handleSubmit} className="p-8 sm:p-10">
          <p className="eyebrow">Register</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">Create your account</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Join Trip Planner and start saving destinations for your next escape.
          </p>

          {message && <div className="mt-6 rounded-2xl bg-teal-50 p-4 font-bold text-teal-800">{message}</div>}
          {error && <div className="mt-6 rounded-2xl bg-rose-50 p-4 font-bold text-rose-700">{error}</div>}

          <div className="mt-8 grid gap-5">
            <label>
              <span className="form-label">Name</span>
              <input
                className="form-input"
                type="text"
                value={form.name}
                onChange={(event) => setForm((value) => ({ ...value, name: event.target.value }))}
                placeholder="Your name"
                required
              />
            </label>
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
                placeholder="Create a password"
                minLength={6}
                required
              />
            </label>
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-8 w-full py-3 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Creating account...' : 'Register'}
          </button>
          <p className="mt-6 text-center font-semibold text-slate-600 dark:text-slate-300">
            Already have an account?{' '}
            <Link to="/login" className="font-black text-teal-700 underline underline-offset-4 dark:text-teal-300">
              Login
            </Link>
          </p>
        </form>

        <div className="relative hidden min-h-[600px] md:block">
          <img
            src="https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1200&q=85"
            alt="Beautiful coastal destination"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-teal-200">Start exploring</p>
            <h1 className="mt-3 text-4xl font-black">Your dream journey starts with one saved trip.</h1>
          </div>
        </div>
      </section>
    </motion.main>
  )
}

export default Register
