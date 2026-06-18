import React, { useState } from 'react';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  
  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
  };
  
  const handleAuthSuccess = () => {
    // Redirecionar para a página principal após autenticação bem-sucedida
    window.location.href = '/';
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-600">Receitas Saudáveis</h1>
          <p className="text-gray-600 mt-2">Encontre receitas saudáveis para sua dieta</p>
        </div>
        
        {isLogin ? (
          <LoginForm 
            onSignupClick={toggleAuthMode} 
            onSuccess={handleAuthSuccess} 
          />
        ) : (
          <SignupForm 
            onLoginClick={toggleAuthMode} 
            onSuccess={handleAuthSuccess} 
          />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
