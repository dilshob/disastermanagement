package com.disaster.management.repository;

import com.disaster.management.model.Disaster;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;

@Repository
public interface DisasterRepository extends ReactiveMongoRepository<Disaster, String> {
    
    Flux<Disaster> findBySeverity(String severity);
    
    Flux<Disaster> findByType(String type);
}
