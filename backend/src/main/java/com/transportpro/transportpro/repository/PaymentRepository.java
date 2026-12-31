package com.transportpro.transportpro.repository;

import com.transportpro.transportpro.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}