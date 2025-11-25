import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';
import CultivationPanel from '../components/CultivationPanel';
import AlchemyPanel from '../components/AlchemyPanel';
import ForgingPanel from '../components/ForgingPanel';
import ExplorationPanel from '../components/ExplorationPanel';
import CharacterStats from '../components/CharacterStats';

type ActivePanel = 'cultivation' | 'alchemy' | 'forging' | 'exploration';

const Game: React.FC = () => {
  const navigate = useNavigate();
  const { character } = useGame();
  const { logout } = useAuth();
  const [activePanel, setActivePanel] = useState<ActivePanel>('cultivation');

  useEffect(() => {
    if (!character) {
      navigate('/character-select');
    }
  }, [character, navigate]);

  if (!character) {
    return null;
  }

  const menuItems = [
    { id: 'cultivation' as ActivePanel, label: 'Cultivar', icon: '🧘', color: 'from-purple-600 to-blue-600' },
    { id: 'alchemy' as ActivePanel, label: 'Alquimia', icon: '⚗️', color: 'from-green-600 to-emerald-600' },
    { id: 'forging' as ActivePanel, label: 'Forjar', icon: '⚒️', color: 'from-orange-600 to-red-600' },
    { id: 'exploration' as ActivePanel, label: 'Explorar', icon: '🗺️', color: 'from-blue-600 to-cyan-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <div className="bg-gray-800/90 border-b border-purple-500/30 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">{character.name}</h1>
            <p className="text-sm text-gray-400">{character.faction.name}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right text-sm">
              <div className="text-yellow-400">💰 {character.gold} Ouro</div>
              <div className="text-blue-400">💎 {character.spiritStones} Pedras Espirituais</div>
            </div>

            <button
              onClick={() => navigate('/character-select')}
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-all"
            >
              Trocar
            </button>

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all"
            >
              Sair
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Character Stats - Sidebar */}
          <div className="lg:col-span-1">
            <CharacterStats character={character} />
          </div>

          {/* Main Panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Menu de Navegação */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePanel(item.id)}
                  className={`py-3 px-4 rounded-lg font-bold text-white transition-all transform hover:scale-105 ${
                    activePanel === item.id
                      ? `bg-gradient-to-r ${item.color} shadow-lg`
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <span className="text-2xl block mb-1">{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Painel Ativo */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-lg border border-purple-500/30 p-6 min-h-[500px]">
              {activePanel === 'cultivation' && <CultivationPanel />}
              {activePanel === 'alchemy' && <AlchemyPanel />}
              {activePanel === 'forging' && <ForgingPanel />}
              {activePanel === 'exploration' && <ExplorationPanel />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;
