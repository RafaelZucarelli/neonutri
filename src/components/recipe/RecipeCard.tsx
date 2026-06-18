import React from 'react';
import { useRecipes } from '../../contexts/RecipeContext';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strTags?: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  showSaveButton?: boolean;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, showSaveButton = true }) => {
  const { saveRecipe, removeRecipe, isSaved } = useRecipes();
  const saved = isSaved(recipe.idMeal);

  const handleSaveToggle = () => {
    if (saved) {
      removeRecipe(recipe.idMeal);
    } else {
      saveRecipe(recipe);
    }
  };

  return (
    <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <img 
        src={recipe.strMealThumb} 
        alt={recipe.strMeal} 
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{recipe.strMeal}</h3>
        <div className="flex space-x-2 mb-3">
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
            {recipe.strCategory}
          </span>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
            {recipe.strArea}
          </span>
        </div>
        <p className="text-gray-600 text-sm line-clamp-3">
          {recipe.strInstructions}
        </p>
        <div className="mt-4 flex justify-between items-center">
          <button className="text-green-600 hover:text-green-800 text-sm font-medium">
            Ver detalhes
          </button>
          
          {showSaveButton && (
            <button 
              onClick={handleSaveToggle}
              className={`transition-colors ${saved ? 'text-red-500 hover:text-red-700' : 'text-gray-400 hover:text-red-500'}`}
              aria-label={saved ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            >
              {saved ? '❤️' : '🤍'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
