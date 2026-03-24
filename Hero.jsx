import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-brand-50 pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-50 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-200 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute top-32 -left-24 w-72 h-72 bg-brand-300 rounded-full blur-3xl opacity-30"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-outfit font-extrabold text-slate-900 tracking-tight mb-8">
          Healthy meals,<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-700">
            zero fuss
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg sm:text-xl md:text-2xl text-slate-600 mx-auto mb-10">
          Discover a world of nutritious, delicious, and easy-to-make recipes that fit perfectly into your busy lifestyle.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/recipes"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full shadow-lg hover:shadow-xl text-white bg-brand-500 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all transform hover:-translate-y-1 w-full sm:w-auto"
          >
            Start exploring
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
