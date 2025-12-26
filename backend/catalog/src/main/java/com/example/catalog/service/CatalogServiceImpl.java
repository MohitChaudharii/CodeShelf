package com.example.catalog.service;


import com.example.catalog.entity.Catalog;
import com.example.catalog.exception.ResourceNotFoundException;
import com.example.catalog.repository.CatalogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

//  Contains business logic and decision making.
@Service    //spring service components
public class CatalogServiceImpl implements CatalogService {

    private final CatalogRepository repo;

    //  constructor injection
    public CatalogServiceImpl(CatalogRepository repo)
    {
        this.repo = repo;
    }

    //fetch all
    @Override
    public List<Catalog> getAllCatalogs() {
        return repo.findAll();
    }

    //fetch by Id
    @Override
    public Catalog getCatalogById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Project Not Found with Id: " + id));
    }

    //create new
    @Override
    public Catalog createCatalog(Catalog catalog) {
        return repo.save(catalog);
    }

    //update
    @Override
    public Catalog updateCatalog(Long id, Catalog updatedCatalog) {

        //  checking if exist
        Catalog existingCatalog = repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Project Not Found with Id: " + id));

        //  update fields
        existingCatalog.setProjectName(updatedCatalog.getProjectName());
        existingCatalog.setProjectDescription(updatedCatalog.getProjectDescription());
        existingCatalog.setTechnologies(updatedCatalog.getTechnologies());
        existingCatalog.setTools(updatedCatalog.getTools());
        existingCatalog.setCreatedBy(updatedCatalog.getCreatedBy());

        //  save the updates
        return repo.save(existingCatalog);
    }

    @Override
    public void deleteCatalog(Long id) {

        //  check if exists
        if (!repo.existsById(id))
        {
            throw new ResourceNotFoundException("Project Not Found with Id: " + id);
        }

        repo.deleteById(id);

    }

    //  search by project name
    @Override
    public List<Catalog> searchProjectName(String projectName) {
        return repo.findByProjectNameContainingIgnoreCase(projectName);
    }

    //  search by technologies
    @Override
    public List<Catalog> searchTechnologies(String technologies) {
        return repo.findByTechnologiesContainingIgnoreCase(technologies);
    }

    //  search by creater
    @Override
    public List<Catalog> searchCreateBy(String createdBy) {
        return repo.findByCreatedByContainingIgnoreCase(createdBy);
    }
}
