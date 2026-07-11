import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import DestinationCard from '../components/DestinationCard'

const destinations = [
  {
    name: 'Santorini',
    description: 'Whitewashed cliffs, blue-domed churches, caldera views and luxury sunsets.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=85',
  },
  {
    name: 'Bali',
    description: 'Tropical beaches, rice terraces, temples and wellness-focused escapes.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85',
  },
  {
    name: 'Swiss Alps',
    description: 'Premium rail journeys, lake towns, alpine hikes and cinematic mountain stays.',
    image: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1000&q=85',
  },
]

const stats = [
  ['120+', 'Curated Trips'],
  ['45K+', 'Happy Travelers'],
  ['4.9', 'Average Rating'],
  ['32', 'Countries'],
]

const reasons = [
  'Handpicked travel experiences',
  'Secure saved trip management',
  'Fast booking-style browsing',
  'Personalized journey planning',
]

const testimonials = [
  {
    name: 'Aarav Mehta',
    text: 'The interface feels premium and made trip selection incredibly simple.',
  },
  {
    name: 'Priya Nair',
    text: 'Saving destinations to My Trips is fast, polished, and easy to manage.',
  },
  {
    name: 'Kabir Singh',
    text: 'Exactly the kind of modern travel planner I wanted for a full stack project.',
  },
]

function Home() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />

      <section className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Popular destinations</p>
          <h2>Explore stays, escapes, and once-in-a-lifetime places</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard key={destination.name} destination={destination} />
          ))}
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Why choose us</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">
              Built for travelers who want clarity and confidence
            </h2>
            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
              A refined browsing experience inspired by leading travel platforms, connected to your Spring Boot API.
            </p>
            <Link to="/trips" className="btn-primary mt-8 px-7 py-3">
              Browse Trips
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="glass-card p-6"
              >
                <span className="text-3xl font-black text-teal-600">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">{reason}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/25 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/10 p-6 text-center backdrop-blur">
                <p className="text-4xl font-black text-teal-300">{value}</p>
                <p className="mt-2 font-semibold text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="section-heading">
          <p className="eyebrow">Testimonials</p>
          <h2>Trusted by modern travelers</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="glass-card p-6">
              <p className="leading-7 text-slate-600 dark:text-slate-300">"{item.text}"</p>
              <p className="mt-5 font-black text-slate-950 dark:text-white">{item.name}</p>
            </article>
          ))}
        </div>
      </section>
    </motion.main>
  )
}

export default Home
