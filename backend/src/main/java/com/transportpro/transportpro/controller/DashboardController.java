package com.transportpro.transportpro.controller;

import com.transportpro.transportpro.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final VehicleRepository vehicleRepository;
    private final DriverRepository driverRepository;
    private final CustomerRepository customerRepository;
    private final BookingRepository bookingRepository;
    private final TripRepository tripRepository;
    private final PaymentRepository paymentRepository;
    private final ExpenseRepository expenseRepository;

    public DashboardController(
            VehicleRepository vehicleRepository,
            DriverRepository driverRepository,
            CustomerRepository customerRepository,
            BookingRepository bookingRepository,
            TripRepository tripRepository,
            PaymentRepository paymentRepository,
            ExpenseRepository expenseRepository) {

        this.vehicleRepository = vehicleRepository;
        this.driverRepository = driverRepository;
        this.customerRepository = customerRepository;
        this.bookingRepository = bookingRepository;
        this.tripRepository = tripRepository;
        this.paymentRepository = paymentRepository;
        this.expenseRepository = expenseRepository;
    }

    @GetMapping
    public Map<String, Long> getDashboard() {

        return Map.of(
            "totalVehicles", vehicleRepository.count(),
            "totalDrivers", driverRepository.count(),
            "totalCustomers", customerRepository.count(),
            "totalBookings", bookingRepository.count(),
            "totalTrips", tripRepository.count(),
            "totalPayments", paymentRepository.count(),
            "totalExpenses", expenseRepository.count()
        );
    }
}
