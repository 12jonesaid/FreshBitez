import RecipeCard from './RecipeCard';

export default function RecipeGrid({ recipes }) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-24">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">No recipes found</h3>
        <p className="text-slate-500">Try adjusting your filters to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
