package com.tripplanner.repository;

import com.tripplanner.model.MyTrip;
import com.tripplanner.model.Trip;
import com.tripplanner.model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MyTripRepository extends JpaRepository<MyTrip, Integer> {
    List<MyTrip> findByUser(User user);
    Optional<MyTrip> findByUserAndTrip(User user, Trip trip);
    void deleteByUserAndTrip(User user, Trip trip);
}
