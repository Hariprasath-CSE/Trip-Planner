package com.tripplanner.controller;

import com.tripplanner.model.Trip;
import com.tripplanner.service.MyTripService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mytrips")
public class MyTripController {
    private final MyTripService myTripService;

    public MyTripController(MyTripService myTripService) {
        this.myTripService = myTripService;
    }

    private String getEmailFromHeader(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7).trim();
        }
        throw new IllegalArgumentException("Unauthorized: Missing or invalid token");
    }

    @GetMapping
    public ResponseEntity<?> getMyTrips(HttpServletRequest request) {
        try {
            String email = getEmailFromHeader(request);
            List<Trip> trips = myTripService.getMyTrips(email);
            return ResponseEntity.ok(trips);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @PostMapping("/add/{tripId}")
    public ResponseEntity<?> addTrip(HttpServletRequest request, @PathVariable Integer tripId) {
        try {
            String email = getEmailFromHeader(request);
            Trip trip = myTripService.addTrip(email, tripId);
            return ResponseEntity.ok(trip);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @DeleteMapping("/remove/{tripId}")
    public ResponseEntity<?> removeTrip(HttpServletRequest request, @PathVariable Integer tripId) {
        try {
            String email = getEmailFromHeader(request);
            myTripService.removeTrip(email, tripId);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }
}
