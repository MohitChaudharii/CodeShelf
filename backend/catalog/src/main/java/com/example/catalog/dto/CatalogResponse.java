package com.example.catalog.dto;


//Used to send data back to frontend.
//Includes id
//Clean structure for UI display
public class CatalogResponse {

    private Long id;
    private String projectName;
    private String projectDescription;
    private String technologies;
    private String tools;
    private String createdBy;

    //  constructor used while mapping entity -> response
    public CatalogResponse(Long id, String projectName, String projectDescription, String technologies, String tools, String createdBy) {
        this.id = id;
        this.projectName = projectName;
        this.projectDescription = projectDescription;
        this.technologies = technologies;
        this.tools = tools;
        this.createdBy = createdBy;
    }

    //  getters only - response object should be immutable
    public Long getId() {
        return id;
    }

    public String getProjectName() {
        return projectName;
    }

    public String getProjectDescription() {
        return projectDescription;
    }

    public String getTechnologies() {
        return technologies;
    }

    public String getTools() {
        return tools;
    }

    public String getCreatedBy() {
        return createdBy;
    }
}
