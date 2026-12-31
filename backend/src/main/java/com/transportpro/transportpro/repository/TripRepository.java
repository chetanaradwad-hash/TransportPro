package com.transportpro.transportpro.repository;

import com.transportpro.transportpro.entity.Trip;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TripRepository extends JpaRepository<Trip, Long> {
}