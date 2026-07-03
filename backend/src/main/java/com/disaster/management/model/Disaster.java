package com.disaster.management.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "disasters")
public class Disaster {

    @Id
    private String id;
    private String name;
    private String type;
    private String severity;
    private String location;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public Disaster(String name, String type, String severity, String location, String description) {
        this.name = name;
        this.type = type;
        this.severity = severity;
        this.location = location;
        this.description = description;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
}
