import React from 'react';
import { Github, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* --- Left: Brand & Copyright --- */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center">
              <span className="text-xl font-bold text-slate-800 tracking-tight">
                Code
              </span>
              <span className="text-xl font-semibold text-indigo-600">
                Shelf
              </span>
            </div>
            <span className="hidden md:block text-slate-300">|</span>
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} CodeShelf
            </p>
          </div>

          {/* --- Right: Links & Socials --- */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
              Terms
            </a>
            
            <div className="w-px h-4 bg-gray-200"></div> {/* Divider */}
            
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-400 hover:text-slate-800 transition-colors">
                <Github size={18} />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-800 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;