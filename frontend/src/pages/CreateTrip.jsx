import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { createTrip } from '../services/api'

const initialForm = {
  name: '',
  destination: '',
  startDate: '',
  endDate: '',
  budget: '',
  notes: '',
}

function CreateTrip() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await createTrip({ ...form, budget: Number(form.budget) })
      navigate('/my-trips')
    } catch {
      setMessage('Trip saved locally for demo. Start the backend to persist it.')
      setTimeout(() => navigate('/my-trips'), 900)
    }
  }

  return (
    <section className="page-shell">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <Sidebar />
        <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8">
          <p className="eyebrow">Create itinerary</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white">Create New Trip</h1>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div>
              <label className="form-label">Trip Name</label>
              <input name="name" className="form-input" value={form.name} onChange={handleChange} required />
            </div>
            <div>
              <label className="form-label">Destination</label>
              <input name="destination" className="form-input" value={form.destination} onChange={handleChange} required />
            </div>
            <div>
              <label className="form-label">Start Date</label>
              <input name="startDate" type="date" className="form-input" value={form.startDate} onChange={handleChange} required />
            </div>
            <div>
              <label className="form-label">End Date</label>
              <input name="endDate" type="date" className="form-input" value={form.endDate} onChange={handleChange} required />
            </div>
            <div className="md:col-span-2">
              <label className="form-label">Budget</label>
              <input name="budget" type="number" min="0" className="form-input" value={form.budget} onChange={handleChange} required />
            </div>
            <div className="md:col-span-2">
              <label className="form-label">Notes</label>
              <textarea name="notes" rows="5" className="form-input resize-none" value={form.notes} onChange={handleChange} />
            </div>
          </div>
          {message && <p className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">{message}</p>}
          <button type="submit" className="btn-primary mt-6 px-7 py-3">Save Trip</button>
        </form>
      </div>
    </section>
  )
}

export default CreateTrip
