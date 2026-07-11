const MY_TRIPS_KEY = 'tripPlannerMyTrips'

const getTripId = (trip) => trip?.id ?? trip?.tripId ?? trip?._id

const readStoredTrips = () => {
  try {
    const storedTrips = localStorage.getItem(MY_TRIPS_KEY)
    return storedTrips ? JSON.parse(storedTrips) : []
  } catch {
    localStorage.removeItem(MY_TRIPS_KEY)
    return []
  }
}

const writeStoredTrips = (trips) => {
  localStorage.setItem(MY_TRIPS_KEY, JSON.stringify(trips))
}

export const getStoredMyTrips = () => readStoredTrips()

export const addStoredMyTrip = (trip) => {
  const tripId = getTripId(trip)
  if (!tripId) {
    throw new Error('Trip is missing an id.')
  }

  const storedTrips = readStoredTrips()
  const alreadySaved = storedTrips.some((storedTrip) => String(getTripId(storedTrip)) === String(tripId))
  const updatedTrips = alreadySaved ? storedTrips : [...storedTrips, trip]
  writeStoredTrips(updatedTrips)
  return updatedTrips
}

export const removeStoredMyTrip = (tripId) => {
  const updatedTrips = readStoredTrips().filter((trip) => String(getTripId(trip)) !== String(tripId))
  writeStoredTrips(updatedTrips)
  return updatedTrips
}
