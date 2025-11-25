import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleStart = () => {
    if (isAuthenticated) {
      navigate('/character-select');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white p-4">
      {/* Logo/Título */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 bg-clip-text text-transparent">
          Sistema Murim
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-2">
          Jogo de Cultivo Imortal
        </p>
        <p className="text-sm md:text-base text-gray-400">
          Trilhe o caminho da imortalidade
        </p>
      </div>

      {/* Botões principais */}
      <div className="flex flex-col gap-4 w-full max-w-md">
        <button
          onClick={handleStart}
          className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          ⚔️ Criar Cultivador
        </button>

        {!isAuthenticated && (
          <button
            onClick={() => navigate('/login')}
            className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
          >
            Já tenho conta
          </button>
        )}

        {isAuthenticated && (
          <button
            onClick={() => navigate('/character-select')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
          >
            Selecionar Personagem
          </button>
        )}
      </div>

      {/* Informações */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30">
          <h3 className="text-xl font-bold mb-2 text-yellow-400">🌟 Cultive</h3>
          <p className="text-gray-300 text-sm">
            Avance pelos reinos do cultivo e alcance a imortalidade
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30">
          <h3 className="text-xl font-bold mb-2 text-red-400">⚔️ Explore</h3>
          <p className="text-gray-300 text-sm">
            Desbrave mapas interativos e enfrente inimigos poderosos
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30">
          <h3 className="text-xl font-bold mb-2 text-blue-400">🔮 Crie</h3>
          <p className="text-gray-300 text-sm">
            Domine alquimia e forja para criar itens lendários
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>Sistema Murim © 2024</p>
        <p>Versão 1.0.0</p>
      </div>
    </div>
  );
};

export default Home;
