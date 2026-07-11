import { motion } from 'framer-motion'

function DestinationCard({ destination }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="overflow-hidden rounded-[1.75rem] bg-white shadow-xl shadow-slate-900/8 ring-1 ring-slate-200/70 dark:bg-white/10 dark:ring-white/10"
    >
      <img src={destination.image} alt={destination.name} className="h-64 w-full object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-black text-slate-950 dark:text-white">{destination.name}</h3>
        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{destination.description}</p>
      </div>
    </motion.article>
  )
}

export default DestinationCard
