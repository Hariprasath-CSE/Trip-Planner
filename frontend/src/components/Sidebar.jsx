import { NavLink } from 'react-router-dom'

const items = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Create Trip', path: '/create-trip' },
  { label: 'My Trips', path: '/my-trips' },
  { label: 'Profile', path: '/profile' },
]

function Sidebar() {
  return (
    <aside className="glass-card h-fit p-4">
      <p className="px-3 pb-3 text-xs font-black uppercase tracking-[0.2em] text-slate-500">Workspace</p>
      <nav className="grid gap-2">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-2xl px-4 py-3 text-sm font-bold transition ${
                isActive
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
                  : 'text-slate-700 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-white/10'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
