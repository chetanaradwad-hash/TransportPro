package com.transportpro.transportpro.service;

import com.transportpro.transportpro.entity.Driver;
import com.transportpro.transportpro.repository.DriverRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DriverService {

    private final DriverRepository driverRepository;

    public DriverService(DriverRepository driverRepository) {
        this.driverRepository = driverRepository;
    }

    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }

    public Driver getDriverById(Long id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Driver not found: " + id));
    }

    public Driver createDriver(Driver driver) {
        return driverRepository.save(driver);
    }

    public Driver updateDriver(Long id, Driver updatedDriver) {
        Driver driver = getDriverById(id);
        driver.setFullName(updatedDriver.getFullName());
        driver.setLicenseNumber(updatedDriver.getLicenseNumber());
        driver.setPhone(updatedDriver.getPhone());
        driver.setStatus(updatedDriver.getStatus());
        return driverRepository.save(driver);
    }

    public void deleteDriver(Long id) {
        driverRepository.delete(getDriverById(id));
    }
}