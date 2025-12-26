package com.example.catalog.service;

import com.example.catalog.entity.Catalog;

import java.util.List;

//  Defines WHAT operations the Catalog module supports (contract).
public interface CatalogService {

    //fetch all
    List<Catalog> getAllCatalogs();

    //fetch a single by id
    Catalog getCatalogById(Long id);

    //add new
    Catalog createCatalog(Catalog catalog);

    //update existing details
    Catalog updateCatalog(Long id, Catalog catalog);

    //delete by id
    void deleteCatalog(Long id);

    //search by name
    List<Catalog> searchProjectName(String projectName);

    //search by technologies
    List<Catalog> searchTechnologies(String technologies);

    //search by creater name
    List<Catalog> searchCreateBy(String createdBy);
}
