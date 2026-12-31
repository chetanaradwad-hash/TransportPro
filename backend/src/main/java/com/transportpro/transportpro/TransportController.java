package com.transportpro.transportpro;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TransportController {

    @GetMapping("/api/health")
    public String health() {
        return "TransportPro backend is running";
    }
}