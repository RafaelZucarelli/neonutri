import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { RecipeProvider } from './contexts/RecipeContext';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import SavedRecipesPage from './pages/SavedRecipesPage';

// Componente de rota protegida
const ProtectedRoute: React.FC<{ element: React.ReactNode }> = ({ element }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Carregando...</div>;
  }
  
  return isAuthenticated ? <>{element}</> : <Navigate to="/auth" />;
};

// Componente de rota pública (acessível apenas quando não autenticado)
const PublicRoute: React.FC<{ element: React.ReactNode }> = ({ element }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Carregando...</div>;
  }
  
  return isAuthenticated ? <Navigate to="/" /> : <>{element}</>;
};

// Componente principal que define as rotas
const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<PublicRoute element={<AuthPage />} />} />
        <Route path="/" element={<ProtectedRoute element={<HomePage />} />} />
        <Route path="/saved" element={<ProtectedRoute element={<SavedRecipesPage />} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

// Componente App que envolve toda a aplicação com os provedores
const App: React.FC = () => {
  return (
    <AuthProvider>
      <RecipeProvider>
        <AppRoutes />
      </RecipeProvider>
    </AuthProvider>
  );
};

export default App;
