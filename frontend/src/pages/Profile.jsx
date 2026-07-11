import Sidebar from '../components/Sidebar'
import { trips } from '../data/trips'

function Profile() {
  return (
    <section className="page-shell">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <Sidebar />
        <div className="glass-card overflow-hidden">
          <div className="h-44 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
          <div className="p-6 sm:p-8">
            <div className="-mt-20 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
                  alt="User avatar"
                  className="h-32 w-32 rounded-3xl border-4 border-white object-cover shadow-xl dark:border-slate-900"
                />
                <div className="pb-2">
                  <h1 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">Aryan Sharma</h1>
                  <p className="mt-2 font-semibold text-slate-600 dark:text-slate-300">aryan.sharma@example.com</p>
                </div>
              </div>
              <button type="button" className="btn-primary w-fit px-6 py-3">Edit Profile</button>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <ProfileStat label="Trips Created" value={trips.length} />
              <ProfileStat label="Favorite Region" value="Asia" />
              <ProfileStat label="Travel Style" value="Adventure" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProfileStat({ label, value }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 dark:border-white/10 dark:bg-white/10">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
    </div>
  )
}

export default Profile
