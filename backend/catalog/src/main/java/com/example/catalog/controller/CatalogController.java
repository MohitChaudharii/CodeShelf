package com.example.catalog.controller;

import com.example.catalog.dto.CatalogRequest;
import com.example.catalog.dto.CatalogResponse;
import com.example.catalog.entity.Catalog;
import com.example.catalog.service.CatalogService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController     //marks this class as REST API controller
@RequestMapping("/api/catalogs")    //base URL for all catalog APIs
public class CatalogController {

    private final CatalogService service;

    //DI
    public CatalogController(CatalogService service) {
        this.service = service;
    }

    //  get all projects
    @GetMapping
    public ResponseEntity<List<CatalogResponse>> getAllCatalogs()
    {
        List<Catalog> catalogs = service.getAllCatalogs();

        //  convert entity -> response DTO
        List<CatalogResponse> response = catalogs.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    //  get project by id
    @GetMapping("/{id}")
    public ResponseEntity<CatalogResponse> getCatalogById(@PathVariable Long id)
    {
        Catalog catalog = service.getCatalogById(id);

        return ResponseEntity.ok(mapToResponse(catalog));
    }

    // create new project
    @PostMapping
    public ResponseEntity<CatalogResponse> createCatalog(@Valid @RequestBody CatalogRequest request) {

        //  convert request DTO -> entity
        Catalog catalog = mapToEntity(request);

        Catalog savedCatalog = service.createCatalog(catalog);

        return new ResponseEntity<>(mapToResponse(savedCatalog),
                HttpStatus.CREATED);
    }

    //  update existing project
    @PutMapping("/{id}")
    public ResponseEntity<CatalogResponse> updateCatalog(@PathVariable Long id, @Valid @RequestBody CatalogRequest request) {
        Catalog updatedEntity = mapToEntity(request);

        Catalog updatedCatalog = service.updateCatalog(id, updatedEntity);

        return ResponseEntity.ok(mapToResponse(updatedCatalog));

    }

    //  delete project
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCatalog(@PathVariable Long id)
    {
        service.deleteCatalog(id);

        return ResponseEntity.ok("Project deleted successfully");

    }

    @GetMapping("/search")
    public ResponseEntity<List<CatalogResponse>> searchByProjectName(@RequestParam String projectName)
    {
        List<Catalog> catalogs = service.searchProjectName(projectName);

        List<CatalogResponse> response = catalogs.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);

    }

    //   mapping methods (private helpers)

    //  convert Catalog Entity -> CatalogResponse DTO
    private CatalogResponse mapToResponse(Catalog catalog)
    {
        return new CatalogResponse(
                catalog.getId(),
                catalog.getProjectName(),
                catalog.getProjectDescription(),
                catalog.getTechnologies(),
                catalog.getTools(),
                catalog.getCreatedBy()
        );
    }

    //  convert CatalogRequest DTO -> Catalog Entity
    private Catalog mapToEntity(CatalogRequest request)
    {
        Catalog catalog = new Catalog();
        catalog.setProjectName(request.getProjectName());
        catalog.setProjectDescription(request.getProjectDescription());
        catalog.setTechnologies(request.getTechnologies());
        catalog.setTools(request.getTools());
        catalog.setCreatedBy(request.getCreatedBy());

        return catalog;
    }
}
