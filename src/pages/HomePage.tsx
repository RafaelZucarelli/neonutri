import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import DietSelector from '../components/diet/DietSelector';
import RecipeCard from '../components/recipe/RecipeCard';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strTags?: string;
}

const HomePage: React.FC = () => {
  const { user, logout } = useAuth();
  const [selectedDiet, setSelectedDiet] = useState<string>('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  
  const handleDietSelect = async (dietType: string) => {
    setSelectedDiet(dietType);
    await searchRecipes(dietType);
  };
  
  const searchRecipes = async (dietType: string) => {
    setLoading(true);
    setError('');
    
    try {
      // Mapeamento de dietas para categorias/ingredientes na TheMealDB
      let searchParam = '';
      
      switch (dietType) {
        case 'vegetarian':
          searchParam = 'c=Vegetarian';
          break;
        case 'vegan':
          // TheMealDB não tem categoria vegana específica, então usamos vegetariana como aproximação
          searchParam = 'c=Vegetarian';
          break;
        case 'low-carb':
          // Aproximação usando categorias que tendem a ser low-carb
          searchParam = 'c=Seafood';
          break;
        case 'keto':
          // Aproximação usando proteínas (comum em keto)
          searchParam = 'i=chicken_breast';
          break;
        case 'paleo':
          // Aproximação usando carnes (comum em paleo)
          searchParam = 'i=beef';
          break;
        default:
          // Dieta balanceada - usamos uma categoria geral
          searchParam = 'c=Miscellaneous';
      }
      
      // Fazendo a chamada para a API TheMealDB
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?${searchParam}`);
      const data = await response.json();
      
      if (data.meals) {
        // Limitando a 10 receitas para melhor performance
        const limitedRecipes = data.meals.slice(0, 10);
        
        // Para cada receita, buscamos os detalhes completos
        const detailedRecipes = await Promise.all(
          limitedRecipes.map(async (recipe: any) => {
            const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`);
            const detailData = await detailResponse.json();
            return detailData.meals[0];
          })
        );
        
        setRecipes(detailedRecipes);
      } else {
        setRecipes([]);
        setError('Nenhuma receita encontrada para esta dieta');
      }
    } catch (err) {
      console.error('Erro ao buscar receitas:', err);
      setError('Ocorreu um erro ao buscar as receitas. Por favor, tente novamente.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">NeoNutri</h1>
          <div className="flex items-center space-x-4">
            <Link to="/saved" className="text-green-600 hover:text-green-800">
              Receitas Salvas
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
        {!selectedDiet ? (
          <DietSelector onSelectDiet={handleDietSelect} />
        ) : (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Receitas para Dieta {selectedDiet}</h2>
              <button
                onClick={() => setSelectedDiet('')}
                className="text-green-600 hover:text-green-800"
              >
                Escolher outra dieta
              </button>
            </div>
            
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-600">Carregando receitas...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-600">{error}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.idMeal} recipe={recipe} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
