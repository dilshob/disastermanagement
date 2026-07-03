package com.disaster.management.service;

import com.disaster.management.model.Disaster;
import com.disaster.management.repository.DisasterRepository;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class DisasterService {

    private final DisasterRepository disasterRepository;

    public DisasterService(DisasterRepository disasterRepository) {
        this.disasterRepository = disasterRepository;
    }

    public Flux<Disaster> getAllDisasters() {
        return disasterRepository.findAll();
    }

    public Mono<Disaster> getDisasterById(String id) {
        return disasterRepository.findById(id);
    }

    public Mono<Disaster> createDisaster(Disaster disaster) {
        return disasterRepository.save(disaster);
    }

    public Mono<Disaster> updateDisaster(String id, Disaster disasterDetails) {
        return disasterRepository.findById(id)
                .map(existingDisaster -> {
                    existingDisaster.setName(disasterDetails.getName());
                    existingDisaster.setType(disasterDetails.getType());
                    existingDisaster.setSeverity(disasterDetails.getSeverity());
                    existingDisaster.setLocation(disasterDetails.getLocation());
                    existingDisaster.setDescription(disasterDetails.getDescription());
                    return existingDisaster;
                })
                .flatMap(disasterRepository::save);
    }

    public Mono<Void> deleteDisaster(String id) {
        return disasterRepository.deleteById(id);
    }

    public Flux<Disaster> findBySeverity(String severity) {
        return disasterRepository.findBySeverity(severity);
    }

    public Flux<Disaster> findByType(String type) {
        return disasterRepository.findByType(type);
    }
}
