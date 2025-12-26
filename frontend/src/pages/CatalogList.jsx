import React, { useEffect, useState } from "react";
import { ArrowRight, Layers, Wrench, UserCircle2 } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getAllCatalogs, searchCatalogs } from "../api";

const CatalogList = () => {
  const navigate = useNavigate();
  const [catalogs, setCatalogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let response;

        if (searchQuery) {
          // searchQuery comes from URL params (e.g., ?search=java)
          response = await searchCatalogs(searchQuery);
        } else {
          response = await getAllCatalogs();
        }

        setCatalogs(response.data); // backend already returns List<CatalogResponse>
      } catch (error) {
        console.error("Failed to fetch catalogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchQuery]);

  // --- Loading State ---
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4 bg-slate-50">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium animate-pulse">
          {searchQuery ? "Searching..." : "Loading your library..."}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Section (Dynamic) --- */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3">
            {searchQuery ? "Search Results" : "Discover Innovation"}
          </h2>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : "The Project Catalog."}
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
            {searchQuery
              ? "Found the following projects matching your search."
              : "Explore a curated collection of projects, showcasing the latest technologies."}
          </p>

          {/* Show "Clear Search" button if searching */}
          {searchQuery && (
            <button
              onClick={() => navigate("/")}
              className="mt-4 text-indigo-600 font-semibold hover:underline"
            >
              ← Clear Search & Show All
            </button>
          )}
        </div>

        {/* --- List Section --- */}
        <div className="grid grid-cols-1 gap-8">
          {catalogs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500 text-lg">No projects found.</p>
              {searchQuery ? (
                <p className="text-slate-400 mt-2">
                  Try searching for a different keyword.
                </p>
              ) : (
                <button
                  onClick={() => navigate("/add")}
                  className="mt-4 text-indigo-600 font-semibold hover:underline"
                >
                  Add the first one?
                </button>
              )}
            </div>
          ) : (
            catalogs.map((project) => {
              // --- SAFETY LOGIC ---
              const technologies = (project.technologies || "")
                .split(",")
                .map((t) => t.trim())
                .filter((t) => t.length > 0);

              const tools = (project.tools || "")
                .split(",")
                .map((t) => t.trim())
                .filter((t) => t.length > 0);

              return (
                <div
                  key={project.id}
                  className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-out"
                >
                  <div className="flex flex-col lg:flex-row gap-8 lg:items-start">
                    {/* 1. Identity */}
                    <div className="lg:w-1/3">
                      <h3 className="text-3xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                        {project.projectName}
                      </h3>
                      <div className="flex items-center text-slate-500 font-medium bg-slate-50 w-fit px-3 py-1.5 rounded-full border border-slate-100">
                        <UserCircle2 className="w-5 h-5 mr-2 text-indigo-500" />
                        <span className="text-sm">
                          Created by{" "}
                          <span className="text-slate-700 font-semibold">
                            {project.createdBy}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* 2. Description */}
                    <div className="lg:w-1/3 relative">
                      <div className="hidden lg:block absolute left-0 top-2 bottom-2 w-px bg-slate-100"></div>
                      <p className="text-lg text-slate-600 leading-relaxed lg:pl-8">
                        {project.projectDescription}
                      </p>
                    </div>

                    {/* 3. Tech Stack & Action */}
                    <div className="lg:w-1/3 flex flex-col gap-6">
                      <div className="space-y-3">
                        {technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 items-center">
                            <Layers className="w-4 h-4 text-indigo-500 mr-1" />
                            {technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold rounded-full uppercase tracking-wide"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                        {tools.length > 0 && (
                          <div className="flex flex-wrap gap-2 items-center">
                            <Wrench className="w-4 h-4 text-slate-400 mr-1" />
                            {tools.map((tool, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 bg-slate-50 text-slate-600 border border-slate-200 text-xs font-medium rounded-full"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="lg:self-end mt-auto">
                        <button
                          onClick={() => navigate(`/catalog/${project.id}`)}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-full hover:bg-indigo-600 transition-colors duration-300 shadow-lg shadow-slate-200"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CatalogList;
