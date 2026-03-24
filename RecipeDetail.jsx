import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Flame, CheckCircle2 } from 'lucide-react';
import { recipes } from '../data/recipes';

// Helper to generate some mock ingredients and instructions based on the recipe
const getMockDetails = (title) => {
  return {
    ingredients: [
      `2 cups of fresh ${title.split(' ')[0].toLowerCase()}`,
      '1 tablespoon olive oil',
      'Pinch of sea salt and black pepper',
      '1/2 cup diced onions',
      'Fresh herbs for garnish'
    ],
    instructions: [
      'Prepare all your ingredients by washing and chopping them as needed.',
      'Heat the olive oil in a large pan over medium heat.',
      'Add the ingredients and sauté until they are tender and fragrant.',
      'Season with sea salt and black pepper to taste.',
      'Serve immediately, garnished with fresh herbs.'
    ]
  };
};

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Recipe not found</h2>
          <Link to="/recipes" className="text-brand-600 hover:text-brand-700 underline">
            Return to all recipes
          </Link>
        </div>
      </div>
    );
  }

  const details = getMockDetails(recipe.title);

  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/recipes" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Recipes
        </Link>
        
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="h-64 sm:h-96 relative w-full">
            <img 
              src={recipe.image} 
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full block">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-bold mb-4">
                Healthy Choice
              </div>
              <h1 className="text-3xl sm:text-5xl font-outfit font-bold text-white mb-2">
                {recipe.title}
              </h1>
              <p className="text-slate-200 text-lg max-w-2xl">
                {recipe.shortDescription}
              </p>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 pb-10 border-b border-slate-100">
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50">
                <Users className="w-6 h-6 text-brand-500 mb-2" />
                <span className="text-sm text-slate-500 font-medium">Serves</span>
                <span className="text-lg font-bold text-slate-900">{recipe.servings}</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50">
                <Clock className="w-6 h-6 text-brand-500 mb-2" />
                <span className="text-sm text-slate-500 font-medium">Prep Time</span>
                <span className="text-lg font-bold text-slate-900">{recipe.prepTime} min</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50">
                <Flame className="w-6 h-6 text-brand-500 mb-2" />
                <span className="text-sm text-slate-500 font-medium">Cook Time</span>
                <span className="text-lg font-bold text-slate-900">{recipe.cookTime} min</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-1">
                <h3 className="text-xl font-bold font-outfit text-slate-900 mb-6 flex items-center">
                  Ingredients
                </h3>
                <ul className="space-y-4">
                  {details.ingredients.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-brand-400 mr-3 shrink-0 mt-0.5" />
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="md:col-span-2">
                <h3 className="text-xl font-bold font-outfit text-slate-900 mb-6 flex items-center">
                  Instructions
                </h3>
                <ol className="space-y-6">
                  {details.instructions.map((step, index) => (
                    <li key={index} className="flex">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold shrink-0 mr-4">
                        {index + 1}
                      </span>
                      <p className="text-slate-700 pt-1 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
