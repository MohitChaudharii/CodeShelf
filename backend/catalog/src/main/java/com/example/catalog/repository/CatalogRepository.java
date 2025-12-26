package com.example.catalog.repository;

import com.example.catalog.entity.Catalog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CatalogRepository extends JpaRepository<Catalog, Long> {       //JpaRepository<Catalog, Long>  gives the read-made methods
    //Abstract methods
    //    search by project name
    List<Catalog> findByProjectNameContainingIgnoreCase(String projectName);

    //    search by technologies
    List<Catalog> findByTechnologiesContainingIgnoreCase(String technologies);

    //    search by creator
    List<Catalog> findByCreatedByContainingIgnoreCase(String createdBy);
}
