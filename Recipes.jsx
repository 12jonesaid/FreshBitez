import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import RecipeGrid from '../components/RecipeGrid';
import { recipes } from '../data/recipes';

export default function Recipes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrepTime, setMaxPrepTime] = useState('');
  const [maxCookTime, setMaxCookTime] = useState('');

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
      
      const prepTimeMatch = maxPrepTime 
        ? recipe.prepTime <= parseInt(maxPrepTime, 10) 
        : true;
        
      const cookTimeMatch = maxCookTime 
        ? recipe.cookTime <= parseInt(maxCookTime, 10) 
        : true;

      return matchesSearch && prepTimeMatch && cookTimeMatch;
    });
  }, [searchTerm, maxPrepTime, maxCookTime]);

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-outfit font-extrabold text-slate-900 mb-4 tracking-tight">
            Explore our simple, healthy recipes
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Find the perfect meal for any occasion. Filter by prep and cook time to fit your schedule.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-50 rounded-full blur-3xl opacity-50 -mt-20 -mr-20 pointer-events-none"></div>
          
          <div className="relative flex flex-col md:flex-row gap-6 relative z-10">
            {/* Search */}
            <div className="flex-grow">
              <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
                Search Recipes
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  name="search"
                  id="search"
                  className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all"
                  placeholder="e.g. Avocado Quinoa Salad"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-6 md:w-auto">
              <div className="w-full sm:w-48">
                <label htmlFor="prepTime" className="block text-sm font-medium text-slate-700 mb-2 flex items-center">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Max Prep Time
                </label>
                <select
                  id="prepTime"
                  name="prepTime"
                  className="mt-1 block w-full py-3 px-3 border border-slate-200 bg-white rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all"
                  value={maxPrepTime}
                  onChange={(e) => setMaxPrepTime(e.target.value)}
                >
                  <option value="">Any time</option>
                  <option value="5">Under 5 mins</option>
                  <option value="10">Under 10 mins</option>
                  <option value="15">Under 15 mins</option>
                  <option value="30">Under 30 mins</option>
                </select>
              </div>

              <div className="w-full sm:w-48">
                <label htmlFor="cookTime" className="block text-sm font-medium text-slate-700 mb-2 flex items-center">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Max Cook Time
                </label>
                <select
                  id="cookTime"
                  name="cookTime"
                  className="mt-1 block w-full py-3 px-3 border border-slate-200 bg-white rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all"
                  value={maxCookTime}
                  onChange={(e) => setMaxCookTime(e.target.value)}
                >
                  <option value="">Any time</option>
                  <option value="15">Under 15 mins</option>
                  <option value="30">Under 30 mins</option>
                  <option value="45">Under 45 mins</option>
                  <option value="60">Under 60 mins</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6 flex justify-between items-end">
          <h2 className="text-xl font-bold text-slate-800">
            {filteredRecipes.length} {filteredRecipes.length === 1 ? 'Recipe' : 'Recipes'} Found
          </h2>
        </div>

        <RecipeGrid recipes={filteredRecipes} />
        
      </div>
    </div>
  );
}
