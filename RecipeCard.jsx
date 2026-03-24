import { Clock, Users, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }) {
  return (
    <div className="group flex flex-col bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 h-full">
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-slate-200 animate-pulse group-hover:hidden"></div>
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
          <Flame className="w-4 h-4 text-orange-500 mr-1" />
          <span className="text-xs font-bold text-slate-700">Healthy</span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-outfit text-slate-900 mb-2 line-clamp-1">{recipe.title}</h3>
        <p className="text-sm text-slate-500 mb-6 flex-grow line-clamp-2">{recipe.shortDescription}</p>
        
        <div className="grid grid-cols-3 gap-2 mb-6 pt-4 border-t border-slate-50">
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 text-slate-600">
            <Users className="w-4 h-4 text-brand-500 mb-1" />
            <span className="text-xs font-medium">{recipe.servings} Serves</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 text-slate-600">
            <Clock className="w-4 h-4 text-brand-500 mb-1" />
            <span className="text-xs font-medium">{recipe.prepTime}m Prep</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 text-slate-600">
            <Flame className="w-4 h-4 text-brand-500 mb-1" />
            <span className="text-xs font-medium">{recipe.cookTime}m Cook</span>
          </div>
        </div>

        <Link 
          to={`/recipe/${recipe.id}`}
          className="w-full py-3 px-4 bg-brand-50 hover:bg-brand-500 text-brand-700 hover:text-white rounded-xl font-semibold transition-colors duration-200 text-center block"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
}
