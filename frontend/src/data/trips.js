export const destinations = [
  {
    name: 'Bali, Indonesia',
    description: 'Rice terraces, beaches, temples and sunset cafes.',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Paris, France',
    description: 'Iconic museums, river walks and timeless architecture.',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Kyoto, Japan',
    description: 'Calm shrines, gardens, lantern alleys and tea houses.',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
  },
]

export const trips = [
  {
    id: 1,
    name: 'Bali Adventure',
    destination: 'Bali, Indonesia',
    budget: 145000,
    startDate: '2026-07-14',
    endDate: '2026-07-22',
    notes:
      'Book volcano trek early, keep two relaxed beach days, and reserve a local food tour.',
    image:
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1000&q=80',
    activities: ['Ubud rice walk', 'Mount Batur sunrise', 'Snorkeling in Nusa Penida'],
  },
  {
    id: 2,
    name: 'Swiss Summer Escape',
    destination: 'Interlaken, Switzerland',
    budget: 220000,
    startDate: '2026-08-03',
    endDate: '2026-08-11',
    notes: 'Use rail passes, keep one buffer day for weather, and pack hiking layers.',
    image:
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1000&q=80',
    activities: ['Jungfraujoch', 'Lake Brienz cruise', 'Paragliding'],
  },
  {
    id: 3,
    name: 'Dubai City Break',
    destination: 'Dubai, UAE',
    budget: 90000,
    startDate: '2026-09-18',
    endDate: '2026-09-22',
    notes: 'Prefer evening outdoor plans and reserve the desert safari in advance.',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    activities: ['Desert safari', 'Dubai Marina', 'Museum of the Future'],
  },
]

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export const formatDateRange = (startDate, endDate) => {
  const options = { day: 'numeric', month: 'short', year: 'numeric' }
  return `${new Date(startDate).toLocaleDateString('en-IN', options)} - ${new Date(
    endDate,
  ).toLocaleDateString('en-IN', options)}`
}
