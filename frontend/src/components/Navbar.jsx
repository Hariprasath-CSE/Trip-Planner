import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Trips', path: '/trips' },
  { label: 'My Trips', path: '/my-trips' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-bold transition ${
      isActive
        ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
        : 'text-slate-700 hover:bg-white/70 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/30 bg-white/75 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/75">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <motion.span
            whileHover={{ rotate: 8, scale: 1.05 }}
            className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 via-teal-500 to-emerald-400 text-lg font-black text-white shadow-lg shadow-teal-500/25"
          >
            TP
          </motion.span>
          <span className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
            Trip Planner
          </span>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <span className="max-w-36 truncate text-sm font-bold text-slate-600 dark:text-slate-300">
                {user?.name || 'User'}
              </span>
              <button type="button" onClick={handleLogout} className="btn-secondary px-5 py-2.5">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary px-5 py-2.5">
                Login
              </Link>
              <Link to="/register" className="btn-primary px-5 py-2.5">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 min-w-16 place-items-center rounded-full border border-slate-200 bg-white px-3 text-sm font-black text-slate-900 lg:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-white/10 dark:bg-slate-950"
        >
          <div className="grid gap-2">
            {links.map((link) => (
              <NavLink key={link.path} to={link.path} className={navClass} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <div className="mt-2 grid gap-2">
                <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                  {user?.name || 'User'}
                </p>
                <button type="button" onClick={handleLogout} className="btn-secondary py-3">
                  Logout
                </button>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary py-3">
                  Login
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary py-3">
                  Register
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </header>
  )
}

export default Navbar
