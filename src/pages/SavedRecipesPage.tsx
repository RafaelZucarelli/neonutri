import React from 'react';
import { useRecipes } from '../contexts/RecipeContext';
import { useAuth } from '../contexts/AuthContext';
import RecipeCard from '../components/recipe/RecipeCard';
import { Link } from 'react-router-dom';

const SavedRecipesPage: React.FC = () => {
  const { savedRecipes } = useRecipes();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">NeoNutri</h1>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-green-600 hover:text-green-800">
              Página Inicial
            </Link>
            <span className="text-gray-700">Olá, {user?.name}</span>
            <button
              onClick={logout}
              className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Minhas Receitas Salvas</h2>
          <p className="text-gray-600 mt-2">
            Aqui estão todas as receitas que você salvou para consultar mais tarde.
          </p>
        </div>
        
        {savedRecipes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <p className="text-gray-600 mb-4">Você ainda não salvou nenhuma receita.</p>
            <Link 
              to="/" 
              className="inline-block bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
              Explorar Receitas
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedRecipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SavedRecipesPage;
