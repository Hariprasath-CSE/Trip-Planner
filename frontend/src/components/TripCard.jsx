import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const fallbackImage =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85'

function TripCard({ trip, onAdd, onRemove, action = 'add', loading = false }) {
  const id = trip.id ?? trip.tripId ?? trip._id
  const image = trip.image || trip.imageUrl || trip.destinationImage || trip.photoUrl || fallbackImage
  const title = trip.title || trip.name || 'Untitled Trip'
  const destination = trip.destination || trip.location || 'Featured destination'
  const price = trip.price ?? trip.budget ?? trip.cost ?? 0
  const duration = trip.duration || trip.noOfDays || (trip.days ? `${trip.days} days` : 'Flexible dates')

  return (
    <motion.article
      layout
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-900/8 ring-1 ring-slate-200/70 transition dark:bg-white/10 dark:ring-white/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={image} alt={destination} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-slate-950 backdrop-blur">
          {destination}
        </span>
      </div>
      <div className="p-6">
        <h3 className="min-h-14 text-xl font-black text-slate-950 dark:text-white">{title}</h3>
        <div className="mt-4 flex items-center justify-between gap-4 text-sm font-bold text-slate-500 dark:text-slate-300">
          <span>{duration}</span>
          <span className="whitespace-nowrap text-lg text-teal-700 dark:text-teal-300">
            INR {Number(price).toLocaleString('en-IN')}
          </span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={`/trips/${id}`} className="btn-secondary px-4 py-2 text-sm">
            View Details
          </Link>
          {action === 'remove' ? (
            <button type="button" onClick={() => onRemove?.(id)} disabled={loading} className="btn-danger px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? 'Removing...' : 'Remove'}
            </button>
          ) : (
            <button type="button" onClick={() => onAdd?.(id, trip)} disabled={loading} className="btn-primary px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? 'Adding...' : 'Add To My Trips'}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default TripCard
