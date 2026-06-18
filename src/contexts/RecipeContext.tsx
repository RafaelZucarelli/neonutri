import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strTags?: string;
}

interface RecipeContextType {
  savedRecipes: Recipe[];
  saveRecipe: (recipe: Recipe) => void;
  removeRecipe: (recipeId: string) => void;
  isSaved: (recipeId: string) => boolean;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

interface RecipeProviderProps {
  children: ReactNode;
}

export const RecipeProvider: React.FC<RecipeProviderProps> = ({ children }) => {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    // Carregar receitas salvas do localStorage quando o componente é montado
    const storedRecipes = localStorage.getItem('savedRecipes');
    if (storedRecipes) {
      setSavedRecipes(JSON.parse(storedRecipes));
    }
  }, []);

  const saveRecipe = (recipe: Recipe) => {
    setSavedRecipes((prevRecipes) => {
      // Verificar se a receita já está salva
      if (prevRecipes.some((r) => r.idMeal === recipe.idMeal)) {
        return prevRecipes;
      }
      
      // Adicionar nova receita à lista
      const updatedRecipes = [...prevRecipes, recipe];
      
      // Salvar no localStorage
      localStorage.setItem('savedRecipes', JSON.stringify(updatedRecipes));
      
      return updatedRecipes;
    });
  };

  const removeRecipe = (recipeId: string) => {
    setSavedRecipes((prevRecipes) => {
      const updatedRecipes = prevRecipes.filter((recipe) => recipe.idMeal !== recipeId);
      
      // Atualizar localStorage
      localStorage.setItem('savedRecipes', JSON.stringify(updatedRecipes));
      
      return updatedRecipes;
    });
  };

  const isSaved = (recipeId: string) => {
    return savedRecipes.some((recipe) => recipe.idMeal === recipeId);
  };

  return (
    <RecipeContext.Provider
      value={{
        savedRecipes,
        saveRecipe,
        removeRecipe,
        isSaved,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipes = (): RecipeContextType => {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error('useRecipes deve ser usado dentro de um RecipeProvider');
  }
  return context;
};
