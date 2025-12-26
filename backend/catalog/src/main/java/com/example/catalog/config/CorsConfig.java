package com.example.catalog.config;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

//CORS: Cross-Origin Resource Sharing

@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigure()
    {
        //  WebMvcConfigure allows us to customize Spring MVC settings
        return new WebMvcConfigurer() {

            @Override
            public void addCorsMappings(CorsRegistry registry) {

                registry.addMapping("/**")      //allow CORS for all API endpoints
                        .allowedOrigins("http://localhost:5173")    //allow requests only from React + vite dev server
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")      //HTTP methods allowed from frontend
                        .allowedHeaders("*")        //allow all headers (Content-type, Authorization, ...)
                        .allowCredentials(true)     //allow cookies/ authentication header (optional)
                        .maxAge(3600);         //cache the CORS preflight response for 1 hour
            }
        };
    }
}

//React (5173) → Spring Boot (8080)