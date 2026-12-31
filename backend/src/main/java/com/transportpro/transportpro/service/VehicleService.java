
package com.transportpro.transportpro.service;

import com.transportpro.transportpro.entity.Vehicle;
import com.transportpro.transportpro.repository.VehicleRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VehicleService {

    private final VehicleRepository vehicleRepository;

    public VehicleService(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }

    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public Vehicle getVehicleById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found: " + id));
    }

    public Vehicle createVehicle(Vehicle vehicle) {

        String registrationNumber =
                vehicle.getRegistrationNumber().trim().toUpperCase();

        if (vehicleRepository.existsByRegistrationNumber(registrationNumber)) {
            throw new RuntimeException(
                "This vehicle is already registered. Please enter a different registration number."
            );
        }

        vehicle.setRegistrationNumber(registrationNumber);

        return vehicleRepository.save(vehicle);
    }

    public Vehicle updateVehicle(Long id, Vehicle updatedVehicle) {
        Vehicle vehicle = getVehicleById(id);

        vehicle.setRegistrationNumber(updatedVehicle.getRegistrationNumber());
        vehicle.setVehicleType(updatedVehicle.getVehicleType());
        vehicle.setCapacity(updatedVehicle.getCapacity());
        vehicle.setStatus(updatedVehicle.getStatus());

        return vehicleRepository.save(vehicle);
    }

    public void deleteVehicle(Long id) {
        vehicleRepository.delete(getVehicleById(id));
    }
}
