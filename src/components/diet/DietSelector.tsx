import React, { useState } from 'react';

interface DietType {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

interface DietSelectorProps {
  onSelectDiet: (dietType: string) => void;
}

const DietSelector: React.FC<DietSelectorProps> = ({ onSelectDiet }) => {
  const [selectedDiet, setSelectedDiet] = useState<string>('');
  const [dietTypes] = useState<DietType[]>([
    {
      id: 'balanced',
      name: 'Balanceada',
      description: 'Dieta com proporção equilibrada de proteínas, carboidratos e gorduras.',
      imageUrl: '/balanced-diet.jpg'
    },
    {
      id: 'low-carb',
      name: 'Low Carb',
      description: 'Dieta com baixo teor de carboidratos, focada em proteínas e gorduras saudáveis.',
      imageUrl: '/low-carb-diet.jpg'
    },
    {
      id: 'vegetarian',
      name: 'Vegetariana',
      description: 'Dieta sem carnes, baseada em vegetais, grãos, legumes e laticínios.',
      imageUrl: '/vegetarian-diet.jpg'
    },
    {
      id: 'vegan',
      name: 'Vegana',
      description: 'Dieta sem produtos de origem animal, baseada apenas em vegetais.',
      imageUrl: '/vegan-diet.jpg'
    },
    {
      id: 'keto',
      name: 'Cetogênica',
      description: 'Dieta rica em gorduras e muito baixa em carboidratos.',
      imageUrl: '/keto-diet.jpg'
    },
    {
      id: 'paleo',
      name: 'Paleolítica',
      description: 'Dieta baseada em alimentos que seriam consumidos na era paleolítica.',
      imageUrl: '/paleo-diet.jpg'
    }
  ]);

  const handleDietSelect = (dietId: string) => {
    setSelectedDiet(dietId);
    onSelectDiet(dietId);
  };

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-center mb-6">Escolha seu tipo de dieta</h2>
      <p className="text-center text-gray-600 mb-8">
        Selecione o tipo de dieta para encontrar receitas saudáveis personalizadas
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dietTypes.map((diet) => (
          <div 
            key={diet.id}
            className={`
              border rounded-lg overflow-hidden shadow-md cursor-pointer transition-all
              ${selectedDiet === diet.id ? 'ring-2 ring-green-500 scale-105' : 'hover:shadow-lg'}
            `}
            onClick={() => handleDietSelect(diet.id)}
          >
            <div className="h-40 bg-gray-200 flex items-center justify-center">
              <div className="text-4xl">{diet.name.charAt(0)}</div>
              {/* Em um ambiente real, usaríamos a imagem: <img src={diet.imageUrl} alt={diet.name} className="w-full h-full object-cover" /> */}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">{diet.name}</h3>
              <p className="text-gray-600 text-sm">{diet.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      {selectedDiet && (
        <div className="mt-8 text-center">
          <button 
            className="bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            onClick={() => onSelectDiet(selectedDiet)}
          >
            Buscar Receitas
          </button>
        </div>
      )}
    </div>
  );
};

export default DietSelector;
