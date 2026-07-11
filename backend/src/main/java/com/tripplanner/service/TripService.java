package com.tripplanner.service;

import com.tripplanner.model.Trip;
import com.tripplanner.repository.TripRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class TripService {
    private final TripRepository tripRepository;

    public TripService(TripRepository tripRepository) {
        this.tripRepository = tripRepository;
    }

    public List<Trip> findAll() {
        return tripRepository.findAll();
    }

    public Optional<Trip> findById(Integer id) {
        return tripRepository.findById(id);
    }

    public Trip save(Trip trip) {
        if (trip.getImageUrl() == null || trip.getImageUrl().isBlank()) {
            trip.setImageUrl("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80");
        }
        return tripRepository.save(trip);
    }

    public Optional<Trip> update(Integer id, Trip updatedTrip) {
        if (!tripRepository.existsById(id)) {
            return Optional.empty();
        }
        updatedTrip.setId(id);
        return Optional.of(tripRepository.save(updatedTrip));
    }

    public boolean delete(Integer id) {
        if (!tripRepository.existsById(id)) {
            return false;
        }
        tripRepository.deleteById(id);
        return true;
    }
}
