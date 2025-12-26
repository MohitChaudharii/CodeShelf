import React, { useState } from "react";
import { addCatalog } from "../api";
import { useNavigate } from "react-router-dom";

const AddCatalog = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false); // 1. Added Loading State

  const [formData, setFormData] = useState({
    projectName: "",
    projectDescription: "",
    technologies: "",
    tools: "",
    createdBy: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true); // Start loading
    try {
      await addCatalog(formData);
      navigate("/");
    } catch (error) {
      console.error("Failed to add catalog:", error);
      alert("Failed to save project. Please try again."); // Simple error feedback
    } finally {
      setIsSubmitting(false); // Stop loading
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 bg-white">
          <h1 className="text-3xl font-bold text-slate-900">Add New Catalog</h1>
          <p className="text-slate-500 mt-1">
            Create and organize your project in CodeShelf
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  name="projectName"
                  value={formData.projectName} // 2. Added value prop
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow"
                  placeholder="CodeShelf Platform"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Project Description
                </label>
                <textarea
                  name="projectDescription"
                  value={formData.projectDescription} // 2. Added value prop
                  onChange={handleChange}
                  rows="6"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow resize-none"
                  placeholder="Brief overview of your project..."
                  required
                />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Technologies
                </label>
                <input
                  type="text"
                  name="technologies"
                  value={formData.technologies} // 2. Added value prop
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow"
                  placeholder="React, Spring Boot, PostgreSQL"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Tools
                </label>
                <input
                  type="text"
                  name="tools"
                  value={formData.tools} // 2. Added value prop
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow"
                  placeholder="VS Code, Git, Docker"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Creator Name
                </label>
                <input
                  type="text"
                  name="createdBy"
                  value={formData.createdBy} // 2. Added value prop
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow"
                  placeholder="Your name"
                  required
                />
              </div>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="mt-10 flex justify-end gap-4 border-t border-slate-50 pt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition focus:outline-none focus:ring-2 focus:ring-slate-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting} // Disable while loading
              className={`px-6 py-3 rounded-lg text-white font-semibold shadow-md transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                isSubmitting 
                  ? "bg-indigo-400 cursor-not-allowed" 
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {isSubmitting ? "Saving..." : "Save Catalog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCatalog;