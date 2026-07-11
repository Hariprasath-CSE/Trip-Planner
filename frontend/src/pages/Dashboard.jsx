import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import StatsCard from '../components/StatsCard'
import TripCard from '../components/TripCard'
import { formatCurrency, trips } from '../data/trips'

function Dashboard() {
  const totalBudget = trips.reduce((sum, trip) => sum + trip.budget, 0)

  return (
    <section className="page-shell">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <Sidebar />
        <div className="space-y-8">
          <div className="glass-card overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="eyebrow">Dashboard</p>
                <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  Welcome, Aryan
                </h1>
                <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
                  Track upcoming trips, budgets, destinations and travel notes from a single workspace.
                </p>
              </div>
              <Link to="/create-trip" className="btn-primary w-fit px-6 py-3">
                Create New Trip
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <StatsCard label="Total Trips" value={trips.length} helper="Trips created" tone="teal" />
            <StatsCard label="Upcoming Trips" value="3" helper="Scheduled this year" tone="amber" />
            <StatsCard label="Total Budget" value={formatCurrency(totalBudget)} helper="Across all active trips" tone="rose" />
          </div>

          <div>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white">Recent Trips</h2>
              <Link to="/my-trips" className="text-sm font-black text-teal-700 dark:text-teal-300">View all</Link>
            </div>
            <div className="grid gap-6 xl:grid-cols-3">
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
