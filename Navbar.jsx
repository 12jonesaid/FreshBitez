import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full glass-card border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-brand-500" />
            <span className="font-outfit font-bold text-xl tracking-tight text-slate-900">
              FreshBites
            </span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Home
            </Link>
            <a href="/#about" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              About
            </a>
            <Link to="/recipes" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Recipes
            </Link>
          </div>
          
          <div className="hidden md:flex items-center">
            <Link 
              to="/recipes" 
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all cursor-pointer"
            >
              Browse Recipes
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500 p-2 rounded-md"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <a
              href="/#about"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <Link
              to="/recipes"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              Recipes
            </Link>
          </div>
          <div className="pt-4 pb-3 border-t border-slate-100">
            <div className="px-4">
              <Link
                to="/recipes"
                className="block w-full text-center px-4 py-3 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-brand-500 hover:bg-brand-600"
                onClick={() => setIsOpen(false)}
              >
                Browse Recipes
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
