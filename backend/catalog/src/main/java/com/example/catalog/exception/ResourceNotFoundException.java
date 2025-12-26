package com.example.catalog.exception;

public class ResourceNotFoundException extends RuntimeException{

    //      Constructor that accepts a custom error message
    public ResourceNotFoundException(String message)
    {
        super(message);     //pass message to RuntimeException
    }
}
