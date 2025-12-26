package com.example.catalog.dto;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

//Used to receive data from frontend (React + Vite)
//when:Creating a project /Updating a project
//Does NOT expose database fields like id
public class CatalogRequest {

    //  project name - cannot be empty
    @NotBlank(message = "Project name is required...")
    @Size(min = 3, max = 100, message = "Project must be between 3 to 100")
    private String projectName;

    //  description
    @NotBlank(message = "Project description is required")
    @Size(max = 500, message = "Description cannot exceed 500 characters")
    private String projectDescription;

    //  technologies
    @NotBlank(message = "Technologies are required")
    private String technologies;

    //  tools
    @NotBlank(message = "Tools are required")
    private String tools;

    //  creater
    @NotBlank( message = "Created by is required")
    private String createdBy;

    // getters and setters
    public @NotBlank(message = "Project name is required...") @Size(min = 3, max = 100, message = "Project must be between 3 to 100") String getProjectName() {
        return projectName;
    }

    public void setProjectName(@NotBlank(message = "Project name is required...") @Size(min = 3, max = 100, message = "Project must be between 3 to 100") String projectName) {
        this.projectName = projectName;
    }

    public @NotBlank(message = "Project description is required") @Size(max = 500, message = "Description cannot exceed 500 characters") String getProjectDescription() {
        return projectDescription;
    }

    public void setProjectDescription(@NotBlank(message = "Project description is required") @Size(max = 500, message = "Description cannot exceed 500 characters") String projectDescription) {
        this.projectDescription = projectDescription;
    }

    public @NotBlank(message = "Technologies are required") String getTechnologies() {
        return technologies;
    }

    public void setTechnologies(@NotBlank(message = "Technologies are required") String technologies) {
        this.technologies = technologies;
    }

    public @NotBlank(message = "Tools are required") String getTools() {
        return tools;
    }

    public void setTools(@NotBlank(message = "Tools are required") String tools) {
        this.tools = tools;
    }

    public @NotBlank(message = "Created by is required") String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(@NotBlank(message = "Created by is required") String createdBy) {
        this.createdBy = createdBy;
    }
}
