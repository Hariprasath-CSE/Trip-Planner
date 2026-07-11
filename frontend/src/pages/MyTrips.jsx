import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import TripCard from '../components/TripCard'
import { getStoredMyTrips, removeStoredMyTrip } from '../services/myTripsStorage'

function MyTrips() {
  const [trips, setTrips] = useState(() => getStoredMyTrips())
  const [loading] = useState(false)
  const [message, setMessage] = useState('')
  const [removingTripId, setRemovingTripId] = useState(null)

  const handleRemove = (tripId) => {
    setRemovingTripId(tripId)
    setMessage('')
    const updatedTrips = removeStoredMyTrip(tripId)
    setTrips(updatedTrips)
    setMessage('Trip removed successfully.')
    setRemovingTripId(null)
  }

  return (
    <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="page-shell pt-32">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Saved trips</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">My Trips</h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
            Your shortlist of destinations, ready whenever you want to plan the next step.
          </p>
        </div>
        <Link to="/trips" className="btn-secondary px-5 py-2.5">
          Explore More
        </Link>
      </div>

      {message && (
        <div className="fixed left-4 right-4 top-24 z-50 mx-auto max-w-3xl rounded-2xl border border-teal-200 bg-teal-50/95 p-4 font-bold text-teal-800 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-teal-300/20 dark:bg-teal-400/15 dark:text-teal-100">
          {message}
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
          ))}
        </div>
      ) : trips.length === 0 ? (
        <div className="glass-card grid min-h-96 place-items-center p-8 text-center">
          <div>
            <p className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-teal-100 text-2xl font-black text-teal-700">
              TP
            </p>
            <h2 className="mt-6 text-3xl font-black text-slate-950 dark:text-white">No saved trips yet</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Explore available trips and add your favorites here.
            </p>
            <Link to="/trips" className="btn-primary mt-7 px-7 py-3">
              Explore Trips
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => {
            const tripId = trip.id ?? trip.tripId ?? trip._id
            return (
              <TripCard
                key={tripId}
                trip={trip}
                action="remove"
                onRemove={handleRemove}
                loading={removingTripId === tripId}
              />
            )
          })}
        </div>
      )}
    </motion.main>
  )
}

export default MyTrips
