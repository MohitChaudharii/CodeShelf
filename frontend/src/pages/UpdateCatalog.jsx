import React, { useEffect, useState } from "react";
import { updateCatalog, getAllCatalogs } from "../api";
import { useNavigate } from "react-router-dom";
import { 
  Type, FileText, Layers, Wrench, User, Save, X, Search, Edit3 
} from "lucide-react";

const UpdateCatalog = () => {
  const navigate = useNavigate();

  // --- STATES ---
  const [step, setStep] = useState("SELECT"); // 'SELECT' or 'EDIT'
  const [projects, setProjects] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  
  // Form State
  const [selectedId, setSelectedId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    projectName: "",
    projectDescription: "",
    technologies: "",
    tools: "",
    createdBy: "", // Note: Backend likely sends 'createdBy', we map it below
  });

  // --- 1. FETCH LIST ON MOUNT ---
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await getAllCatalogs();
        setProjects(res.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoadingList(false);
      }
    };
    fetchProjects();
  }, []);

  // --- HANDLERS ---
  
  // User selects a project to edit
  const handleSelectProject = (project) => {
    setSelectedId(project.id);
    // Pre-fill form (Mapping backend data to form state)
    setFormData({
      projectName: project.projectName,
      projectDescription: project.projectDescription,
      technologies: project.technologies || "",
      tools: project.tools || "",
      createdBy: project.createdBy || project.createdBy, // Handle naming difference
    });
    setStep("EDIT");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateCatalog(selectedId, formData);
      navigate("/"); // Go home after update
    } catch (error) {
      console.error("Failed to update:", error);
      alert("Update failed. Check console.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- RENDER: VIEW 1 - SELECTION LIST ---
  if (step === "SELECT") {
    return (
      <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Update Project</h1>
            <p className="text-lg text-slate-500">Select a project from the list below to edit its details.</p>
          </div>

          {loadingList ? (
             <div className="text-center text-slate-500">Loading projects...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => handleSelectProject(p)}
                  className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-lg hover:border-indigo-200 transition-all duration-200 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit3 className="w-5 h-5 text-indigo-500" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-2 pr-6">{p.projectName}</h3>
                  
                  <div className="flex items-center text-slate-500 text-sm bg-slate-50 w-fit px-3 py-1 rounded-full">
                    <User className="w-3 h-3 mr-2" />
                    <span className="font-medium">{p.createdBy || p.createdBy}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- RENDER: VIEW 2 - EDIT FORM (Same Design as AddCatalog) ---
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Top Bar (Orange/Amber gradient to indicate Edit Mode) */}
        <div className="h-2 bg-gradient-to-r from-amber-400 to-orange-500 w-full"></div>

        <div className="p-8 md:p-10">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Edit Project</h2>
            <p className="text-slate-500 mt-2 text-sm">Update the details for <span className="font-semibold text-indigo-600">{formData.projectName}</span></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name */}
            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Project Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Type className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Description */}
            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <FileText className="h-5 w-5 text-gray-400" />
                </div>
                <textarea
                  name="projectDescription"
                  value={formData.projectDescription}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 focus:outline-none transition-all resize-none"
                />
              </div>
            </div>

            {/* Tech & Tools */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Technologies</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Layers className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="technologies"
                    value={formData.technologies}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tools</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Wrench className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="tools"
                    value={formData.tools}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Creator */}
            <div className="group">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Creator Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="createdBy"
                  value={formData.createdBy}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-50 mt-8">
              <button
                type="button"
                onClick={() => setStep("SELECT")} // Back to list logic
                className="flex items-center px-6 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-all"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center px-8 py-2.5 rounded-lg bg-amber-600 text-sm font-medium text-white shadow-md hover:bg-amber-700 transition-all disabled:opacity-70"
              >
                {isSubmitting ? "Updating..." : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Update Project
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateCatalog;