import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function HeroSection() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=90"
        alt="Scenic mountain lake destination"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-slate-950/10" />
      <div className="absolute bottom-0 left-0 right-0 -z-10 h-44 bg-gradient-to-t from-slate-50 to-transparent dark:from-slate-950" />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-3xl text-white"
        >
          <p className="inline-flex rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-black uppercase tracking-[0.22em] text-teal-100 backdrop-blur-xl">
            Premium travel planning
          </p>
          <h1 className="mt-7 max-w-3xl text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Plan Your Dream Journey
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-100 sm:text-xl">
            Discover amazing destinations and create unforgettable memories.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/trips" className="btn-primary px-7 py-3">
              Explore Trips
            </Link>
            <Link
              to="/register"
              className="rounded-full border border-white/30 bg-white/15 px-7 py-3 font-black text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/25"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
