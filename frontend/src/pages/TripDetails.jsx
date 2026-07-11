import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getFallbackTripById } from '../data/fallbackTrips'
import { addStoredMyTrip } from '../services/myTripsStorage'
import { getApiErrorMessage, getTripById } from '../services/tripService'
import { useAuth } from '../context/AuthContext'

const fallbackImage =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85'

function TripDetails() {
  const { id } = useParams()
  const [trip, setTrip] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [adding, setAdding] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    getTripById(id)
      .then((response) => setTrip(response.data))
      .catch((error) => {
        const fallbackTrip = getFallbackTripById(id)
        if (fallbackTrip) {
          setTrip(fallbackTrip)
          setMessage(getApiErrorMessage(error))
          return
        }
        setMessage(getApiErrorMessage(error))
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleAdd = async () => {
    setMessage('')
    if (!isAuthenticated) {
      setMessage('Please login first.')
      return
    }

    setAdding(true)
    try {
      addStoredMyTrip(trip)
      setMessage('Trip added successfully.')
    } catch {
      setMessage('Unable to add this trip right now.')
    } finally {
      setAdding(false)
    }
  }

  if (loading) {
    return (
      <main className="page-shell pt-32">
        <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
      </main>
    )
  }

  if (!trip) {
    return (
      <main className="page-shell grid place-items-center pt-32 text-center">
        <div className="glass-card max-w-xl p-8">
          <h1 className="text-3xl font-black text-slate-950 dark:text-white">Trip not found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">{message}</p>
          <Link to="/trips" className="btn-primary mt-7 px-7 py-3">
            Back to Trips
          </Link>
        </div>
      </main>
    )
  }

  const image = trip.image || trip.imageUrl || trip.destinationImage || trip.photoUrl || fallbackImage
  const title = trip.title || trip.name || 'Untitled Trip'
  const destination = trip.destination || trip.location || 'Featured destination'
  const price = trip.price ?? trip.budget ?? trip.cost ?? 0
  const duration = trip.duration || trip.noOfDays || (trip.days ? `${trip.days} days` : 'Flexible dates')
  const description =
    trip.description ||
    trip.notes ||
    'A professionally curated travel experience designed for memorable stays, smooth planning, and beautiful destinations.'

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20">
      {message && (
        <div className="fixed left-4 right-4 top-24 z-50 mx-auto max-w-3xl rounded-2xl border border-teal-200 bg-teal-50/95 p-4 font-bold text-teal-800 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-teal-300/20 dark:bg-teal-400/15 dark:text-teal-100">
          {message}
        </div>
      )}

      <section className="relative min-h-[70vh]">
        <img src={image} alt={destination} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-end px-4 pb-14 sm:px-6 lg:px-8">
          <div className="max-w-4xl text-white">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-teal-200">{destination}</p>
            <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">{title}</h1>
            <p className="mt-5 text-xl font-bold">
              {duration} / INR {Number(price).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <article className="glass-card p-8">
            <p className="eyebrow">Trip details</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">Overview</h2>
            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">{description}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ['Destination', destination],
                ['Duration', duration],
                ['Price', `INR ${Number(price).toLocaleString('en-IN')}`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-100 p-5 dark:bg-white/10">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
                  <p className="mt-2 font-black text-slate-950 dark:text-white">{value}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="glass-card h-fit p-8">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-500">Starting from</p>
            <p className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
              INR {Number(price).toLocaleString('en-IN')}
            </p>
            <button
              type="button"
              onClick={handleAdd}
              disabled={adding}
              className="btn-primary mt-6 w-full py-3 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {adding ? 'Adding...' : 'Add To My Trips'}
            </button>
            {!isAuthenticated && (
              <Link to="/login" className="mt-4 inline-block text-sm font-black text-slate-600 underline underline-offset-4 dark:text-slate-300">
                Login to save this trip
              </Link>
            )}
          </aside>
        </div>
      </section>
    </motion.main>
  )
}

export default TripDetails
