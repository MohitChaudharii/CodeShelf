// handles all backend API calls

import axios from "axios";

/**
 * Axios instance
 * -----------------------
 * Centralized configuration for backend APIs
 */
const API = axios.create({
  baseURL: "http://localhost:9090/api/catalogs",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ===============================
   Catalog APIs
================================ */

export const getAllCatalogs = () => {
  return API.get("");
};

/**
 * Search catalogs
 */
export const searchCatalogs = (projectName) => {
  return API.get("/search", {
    params: { projectName } // sends /search?projectname=value
  });
};

// Get catalog by ID
export const getCatalogById = (id) =>
  API.get(`/${id}`);

// Create new catalog
export const addCatalog = (data) =>
  API.post("", data);

// Update existing catalog
export const updateCatalog = (id, data) =>
  API.put(`/${id}`, data);

// Delete catalog
export const deleteCatalog = (id) =>
  API.delete(`/${id}`);

export default API;
