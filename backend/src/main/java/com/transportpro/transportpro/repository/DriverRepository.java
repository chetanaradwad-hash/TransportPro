package com.transportpro.transportpro.repository;

import com.transportpro.transportpro.entity.Driver;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DriverRepository extends JpaRepository<Driver, Long> {
}