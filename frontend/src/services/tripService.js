import api from './api'

export const getTrips = () => api.get('/api/trips')

export const getTripById = (id) => api.get(`/api/trips/${id}`)

export const getMyTrips = () => api.get('/api/mytrips')

export const addTripToMyTrips = (tripId) => api.post(`/api/mytrips/add/${tripId}`)

export const removeTripFromMyTrips = (tripId) => api.delete(`/api/mytrips/remove/${tripId}`)

export const getApiErrorMessage = (error) => {
  if (!error?.response) return 'Backend server is not running.'
  if (error.response.status === 404) return 'Trip service endpoint not found.'
  if (error.response.status === 401) return 'Please login first.'
  return 'Unable to add this trip right now.'
}

export const extractTrips = (payload) => {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.content)) return payload.content
  if (Array.isArray(payload?.trips)) return payload.trips
  if (Array.isArray(payload?.data)) return payload.data
  return []
}
