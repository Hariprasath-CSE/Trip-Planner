package com.tripplanner.service;

import com.tripplanner.model.MyTrip;
import com.tripplanner.model.Trip;
import com.tripplanner.model.User;
import com.tripplanner.repository.MyTripRepository;
import com.tripplanner.repository.TripRepository;
import com.tripplanner.repository.UserRepository;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MyTripService {
    private final MyTripRepository myTripRepository;
    private final UserRepository userRepository;
    private final TripRepository tripRepository;

    public MyTripService(MyTripRepository myTripRepository, UserRepository userRepository, TripRepository tripRepository) {
        this.myTripRepository = myTripRepository;
        this.userRepository = userRepository;
        this.tripRepository = tripRepository;
    }

    public List<Trip> getMyTrips(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return myTripRepository.findByUser(user).stream()
                .map(MyTrip::getTrip)
                .collect(Collectors.toList());
    }

    public Trip addTrip(String email, Integer tripId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new IllegalArgumentException("Trip not found"));

        Optional<MyTrip> existing = myTripRepository.findByUserAndTrip(user, trip);
        if (existing.isPresent()) {
            return trip;
        }

        MyTrip myTrip = new MyTrip(user, trip);
        myTripRepository.save(myTrip);
        return trip;
    }

    @Transactional
    public void removeTrip(String email, Integer tripId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new IllegalArgumentException("Trip not found"));

        myTripRepository.deleteByUserAndTrip(user, trip);
    }
}
