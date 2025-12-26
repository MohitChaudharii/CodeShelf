package com.example.catalog.entity;

import jakarta.persistence.*;
import lombok.*;

import java.lang.String;
import java.time.LocalDateTime;

@Entity
@Table(name = "catalog")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Catalog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)         //same as auto_increment
    private long id;

    @Column(name = "project_name", nullable = false)
    private String projectName;

    @Column(name = "project_description", nullable = false)
    private String projectDescription;

    @Column(name = "technologies", nullable = false)
    private String technologies;

    @Column(name = "tools", nullable = false)
    private String tools;

    @Column(name = "created_by", nullable = false)
    private String createdBy;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist         //automatically sets time and date, no need to write manually
    protected void onCreate()
    {
        this.createdAt = LocalDateTime.now();
    }

    @PreUpdate          //automatically updates time and date, no needs to write it manually
    protected void onUpdate()
    {
        this.updatedAt = LocalDateTime.now();
    }

}
