import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import TripCard from '../components/TripCard'
import { fallbackTrips } from '../data/fallbackTrips'
import { addStoredMyTrip } from '../services/myTripsStorage'
import { extractTrips, getApiErrorMessage, getTrips } from '../services/tripService'
import { useAuth } from '../context/AuthContext'

const maxFallbackPrice = Math.max(...fallbackTrips.map((trip) => trip.price))

function Trips() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [addingTripId, setAddingTripId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [maxPrice, setMaxPrice] = useState(maxFallbackPrice)
  const [sortOrder, setSortOrder] = useState('recommended')
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    getTrips()
      .then((response) => {
        const apiTrips = extractTrips(response.data)
        setTrips(apiTrips.length >= 25 ? apiTrips : fallbackTrips)
      })
      .catch((error) => {
        setTrips(fallbackTrips)
        setMessage(getApiErrorMessage(error))
      })
      .finally(() => setLoading(false))
  }, [])

  const filteredTrips = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return trips
      .filter((trip) => {
        const title = (trip.title || trip.name || '').toLowerCase()
        const destination = (trip.destination || trip.location || '').toLowerCase()
        const price = Number(trip.price ?? trip.budget ?? trip.cost ?? 0)
        const matchesSearch =
          !normalizedSearch || title.includes(normalizedSearch) || destination.includes(normalizedSearch)

        return matchesSearch && price <= Number(maxPrice)
      })
      .sort((firstTrip, secondTrip) => {
        const firstPrice = Number(firstTrip.price ?? firstTrip.budget ?? firstTrip.cost ?? 0)
        const secondPrice = Number(secondTrip.price ?? secondTrip.budget ?? secondTrip.cost ?? 0)

        if (sortOrder === 'price-low') return firstPrice - secondPrice
        if (sortOrder === 'price-high') return secondPrice - firstPrice
        return 0
      })
  }, [maxPrice, searchTerm, sortOrder, trips])

  const handleAdd = async (tripId, trip) => {
    setMessage('')
    if (!isAuthenticated) {
      setMessage('Please login first.')
      return
    }

    setAddingTripId(tripId)
    try {
      addStoredMyTrip(trip)
      setMessage('Trip added successfully.')
    } catch {
      setMessage('Unable to add this trip right now.')
    } finally {
      setAddingTripId(null)
    }
  }

  return (
    <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="page-shell pt-32">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Available trips</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">
            Choose your next destination
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
            Browse curated journeys from your Spring Boot API and save the ones you want to revisit.
          </p>
        </div>
        <p className="font-semibold text-slate-500">{filteredTrips.length} trips available</p>
      </div>

      <div className="glass-card mb-8 grid gap-5 p-5 lg:grid-cols-[1fr_260px_220px]">
        <label>
          <span className="form-label">Search</span>
          <input
            className="form-input"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by title or destination"
          />
        </label>

        <label>
          <span className="form-label">Price Range</span>
          <input
            type="range"
            min="0"
            max={maxFallbackPrice}
            step="1000"
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
            className="mt-4 w-full accent-teal-600"
          />
          <span className="mt-2 block text-sm font-black text-slate-600 dark:text-slate-300">
            Up to INR {Number(maxPrice).toLocaleString('en-IN')}
          </span>
        </label>

        <label>
          <span className="form-label">Sort</span>
          <select className="form-input" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value="recommended">Recommended</option>
            <option value="price-low">Price Low to High</option>
            <option value="price-high">Price High to Low</option>
          </select>
        </label>
      </div>

      {message && (
        <div className="fixed left-4 right-4 top-24 z-50 mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50/95 p-4 font-bold text-teal-800 shadow-xl shadow-slate-900/10 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between dark:border-teal-300/20 dark:bg-teal-400/15 dark:text-teal-100">
          <span>{message}</span>
          {message === 'Please login first.' && (
            <Link to="/login" className="text-sm underline underline-offset-4">
              Go to login
            </Link>
          )}
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
          ))}
        </div>
      ) : filteredTrips.length === 0 ? (
        <div className="glass-card grid min-h-80 place-items-center p-8 text-center">
          <div>
            <h2 className="text-3xl font-black text-slate-950 dark:text-white">No matching trips</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Try changing your search, price range, or sort option.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTrips.map((trip) => {
            const tripId = trip.id ?? trip.tripId ?? trip._id
            return (
              <TripCard key={tripId} trip={trip} onAdd={handleAdd} loading={addingTripId === tripId} />
            )
          })}
        </div>
      )}
    </motion.main>
  )
}

export default Trips
