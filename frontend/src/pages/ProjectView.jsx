import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Layers, Wrench, UserCircle2, Calendar, Share2 } from "lucide-react";
import { getCatalogById } from "../api"; // <-- Import the new API function

const ProjectView = () => {
  const { id } = useParams(); // Get ID from URL (e.g., /catalog/5)
  const navigate = useNavigate();
  
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await getCatalogById(id);
        setProject(response.data);
      } catch (error) {
        console.error("Failed to fetch project details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-4 w-32 bg-slate-200 rounded mb-4"></div>
          <div className="h-2 w-24 bg-slate-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-500">
        <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
        <button onClick={() => navigate('/')} className="text-indigo-600 hover:underline">
          Go back home
        </button>
      </div>
    );
  }

  // --- Logic: Parse Arrays ---
  const technologies = (project.technologies || "").split(",").map(t => t.trim()).filter(Boolean);
  const tools = (project.tools || "").split(",").map(t => t.trim()).filter(Boolean);

  return (
    <div className="min-h-screen bg-white">
      
      {/* --- HERO SECTION (Dark Mode style for contrast) --- */}
      <div className="bg-slate-900 text-white pt-12 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        
        {/* Background decorative blob */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Back Button */}
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center text-slate-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Catalog
          </button>

          {/* Big Title & Meta */}
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              {project.projectName}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-300 text-lg">
              <div className="flex items-center gap-2">
                <UserCircle2 className="w-6 h-6 text-indigo-400" />
                <span className="font-medium text-white">{project.createdBy}</span>
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 bg-slate-600 rounded-full"></div>
              <div className="flex items-center gap-2">
                <span className="bg-indigo-600/20 text-indigo-300 px-3 py-1 rounded-full text-sm font-semibold border border-indigo-500/30">
                  Project ID: #{project.id}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT (Overlapping Card Layout) --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT COLUMN: The "Story" (Description) */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                Project Overview
              </h3>
              <div className="prose prose-lg prose-slate max-w-none">
                <p className="text-xl text-slate-600 leading-relaxed whitespace-pre-line">
                  {project.projectDescription}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The "Specs" (Tech & Tools) */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Tech Stack Card */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Technologies</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {technologies.length > 0 ? technologies.map((tech, i) => (
                  <span key={i} className="px-4 py-2 bg-white text-indigo-700 font-semibold rounded-lg shadow-sm border border-slate-200 text-sm">
                    {tech}
                  </span>
                )) : <span className="text-slate-400 italic">No technologies listed</span>}
              </div>
            </div>

            {/* Tools Card */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-200 rounded-lg text-slate-700">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Tools Used</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.length > 0 ? tools.map((tool, i) => (
                  <span key={i} className="px-4 py-2 bg-white text-slate-600 font-medium rounded-lg shadow-sm border border-slate-200 text-sm">
                    {tool}
                  </span>
                )) : <span className="text-slate-400 italic">No tools listed</span>}
              </div>
            </div>

            {/* Share / Action Card */}
            <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2">
              <Share2 className="w-5 h-5" />
              Share Project
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectView;