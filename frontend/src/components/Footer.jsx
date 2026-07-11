import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <h2 className="text-2xl font-black text-slate-950 dark:text-white">Trip Planner</h2>
          <p className="mt-4 max-w-md leading-7 text-slate-600 dark:text-slate-300">
            A premium travel planning experience for discovering trips, saving favorites, and planning memorable journeys.
          </p>
        </div>
        <div>
          <h3 className="footer-title">Explore</h3>
          <div className="mt-4 grid gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
            <Link to="/trips" className="hover:text-teal-600">Trips</Link>
            <Link to="/my-trips" className="hover:text-teal-600">My Trips</Link>
            <Link to="/login" className="hover:text-teal-600">Login</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Partnership</h3>
          <div className="mt-4 grid gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
            <p>Mohammed Jeseem</p>
            <p>Hariprasath M</p>
            <p>Mei Harish Gokul</p>
            <p>Sugirthan</p>
          </div>
        </div>
        <div>
          <h3 className="footer-title">Support</h3>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            API connected to Spring Boot and ready for MySQL-backed trip data.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-5 text-center text-sm font-semibold text-slate-500 dark:border-white/10">
        2026 Trip Planner. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
