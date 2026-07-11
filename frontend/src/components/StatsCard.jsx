function StatsCard({ label, value, helper, tone = 'teal' }) {
  const tones = {
    teal: 'from-teal-500 to-cyan-500',
    amber: 'from-amber-400 to-orange-500',
    rose: 'from-rose-500 to-pink-500',
  }

  return (
    <article className="glass-card group p-6 transition duration-300 hover:-translate-y-1">
      <div className={`mb-5 h-12 w-12 rounded-2xl bg-gradient-to-br ${tones[tone]} shadow-lg`} />
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{label}</p>
      <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white">{value}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{helper}</p>
    </article>
  )
}

export default StatsCard
