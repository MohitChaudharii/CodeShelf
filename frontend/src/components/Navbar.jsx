import React, { useEffect, useState } from "react";
import { Search, RefreshCw, Plus, Menu, X } from "lucide-react"; // Added Menu & X for mobile
import { useNavigate, useSearchParams } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // Hook to read URL
  
  // State for search input
  const [keyword, setKeyword] = useState("");
  // State for mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- LOOPHOLE FIX 1: Sync Input with URL ---
  // If the user clicks "Back" in the browser, or clears search via URL,
  // the input box should update to match.
  useEffect(() => {
    const currentQuery = searchParams.get("search");
    setKeyword(currentQuery || "");
  }, [searchParams]);

  const handleSearch = (e) => {
    // Trigger on "Enter" key or if called manually (click)
    if (e.key === "Enter" || e.type === "click") {
      if (keyword.trim()) {
        navigate(`/?search=${encodeURIComponent(keyword)}`);
        setIsMobileMenuOpen(false); // Close mobile menu on search
      } else {
        navigate("/");
        setIsMobileMenuOpen(false);
      }
    }
  };

  // Clear search and go home
  const goHome = () => {
    setKeyword("");
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* --- LEFT: Brand Name --- */}
          <div onClick={goHome} className="flex-shrink-0 flex items-center cursor-pointer">
            <span className="text-2xl font-bold text-slate-800 tracking-tight">Code</span>
            <span className="text-2xl font-semibold text-indigo-600">Shelf</span>
          </div>

          {/* --- CENTER: Desktop Search Bar --- */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <SearchBar 
              keyword={keyword} 
              setKeyword={setKeyword} 
              handleSearch={handleSearch} 
            />
          </div>

          {/* --- RIGHT: Desktop Buttons --- */}
          <div className="hidden md:flex items-center space-x-4">
            <NavButtons navigate={navigate} />
          </div>

          {/* --- MOBILE: Hamburger Menu Button --- */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- LOOPHOLE FIX 2: Mobile Menu (Dropdown) --- */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 shadow-lg absolute w-full left-0 z-40">
          <div className="space-y-4 mt-2">
            
            {/* Mobile Search */}
            <SearchBar 
              keyword={keyword} 
              setKeyword={setKeyword} 
              handleSearch={handleSearch} 
              isMobile={true}
            />

            {/* Mobile Buttons (Stacked) */}
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => { navigate("/update"); setIsMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Update Project
              </button>

              <button
                onClick={() => { navigate("/add"); setIsMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-indigo-600 shadow-md hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add New Project
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Helper Components for Clean Code ---

const SearchBar = ({ keyword, setKeyword, handleSearch, isMobile }) => (
  <div className={`relative w-full group ${isMobile ? 'mb-2' : ''}`}>
    <div 
      onClick={handleSearch}
      className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer"
    >
      <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
    </div>
    
    <input
      value={keyword}
      onChange={(e) => setKeyword(e.target.value)}
      onKeyDown={handleSearch}
      type="text"
      className="block w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-full leading-5 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 sm:text-sm shadow-sm transition-all hover:shadow-md"
      placeholder="Search project by names..."
    />

    {/* Clear Button (X) inside input */}
    {keyword && (
      <div 
        onClick={() => { setKeyword(""); }}
        className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
      >
        <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
      </div>
    )}
  </div>
);

const NavButtons = ({ navigate }) => (
  <>
    <button
      onClick={() => navigate("/update")}
      className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-600 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
    >
      <RefreshCw className="h-4 w-4 mr-2" />
      Update
    </button>

    <button
      onClick={() => navigate("/add")}
      className="flex items-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-indigo-600 shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
    >
      <Plus className="h-4 w-4 mr-2" />
      Insert
    </button>
  </>
);

export default Navbar;