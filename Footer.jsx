import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-brand-400" />
            <span className="font-outfit font-bold text-lg text-white">
              FreshBites
            </span>
          </div>
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/recipes" className="hover:text-white transition-colors">Recipes</Link>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-800 text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} FreshBites. All rights reserved. Built for a healthier you.
        </div>
      </div>
    </footer>
  );
}
