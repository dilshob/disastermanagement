package com.disaster.management.controller;

import com.disaster.management.model.Disaster;
import com.disaster.management.service.DisasterService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/disasters")
@CrossOrigin(origins = "*")
public class DisasterController {

    private final DisasterService disasterService;

    public DisasterController(DisasterService disasterService) {
        this.disasterService = disasterService;
    }

    @GetMapping
    public Flux<Disaster> getAllDisasters() {
        return disasterService.getAllDisasters();
    }

    @GetMapping("/{id}")
    public Mono<ResponseEntity<Disaster>> getDisasterById(@PathVariable String id) {
        return disasterService.getDisasterById(id)
                .map(ResponseEntity::ok)
                .defaultIfEmpty(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Mono<ResponseEntity<Disaster>> createDisaster(@RequestBody Disaster disaster) {
        return disasterService.createDisaster(disaster)
                .map(savedDisaster -> ResponseEntity.status(HttpStatus.CREATED).body(savedDisaster));
    }

    @PutMapping("/{id}")
    public Mono<ResponseEntity<Disaster>> updateDisaster(
            @PathVariable String id,
            @RequestBody Disaster disaster) {
        return disasterService.updateDisaster(id, disaster)
                .map(ResponseEntity::ok)
                .defaultIfEmpty(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public Mono<ResponseEntity<Void>> deleteDisaster(@PathVariable String id) {
        return disasterService.deleteDisaster(id)
                .then(Mono.just(ResponseEntity.noContent().<Void>build()))
                .onErrorResume(e -> Mono.just(ResponseEntity.notFound().build()));
    }

    @GetMapping("/severity/{severity}")
    public Flux<Disaster> findBySeverity(@PathVariable String severity) {
        return disasterService.findBySeverity(severity);
    }

    @GetMapping("/type/{type}")
    public Flux<Disaster> findByType(@PathVariable String type) {
        return disasterService.findByType(type);
    }
}
