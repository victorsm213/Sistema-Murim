import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';

interface Recipe {
  id: string;
  name: string;
  description: string;
  cost: { gold: number; spiritStones: number };
  requirements: { alchemy: number };
  effects: string[];
  experience: number;
}

const RECIPES: Recipe[] = [
  {
    id: 'healing_pill',
    name: 'Pílula de Cura Básica',
    description: 'Uma pílula simples que restaura vitalidade.',
    cost: { gold: 50, spiritStones: 5 },
    requirements: { alchemy: 0 },
    effects: ['Restaura 100 HP', '+1 Vitalidade (temporário)'],
    experience: 10,
  },
  {
    id: 'qi_pill',
    name: 'Pílula de Qi',
    description: 'Acelera a absorção de energia espiritual.',
    cost: { gold: 100, spiritStones: 10 },
    requirements: { alchemy: 10 },
    effects: ['+50 Progresso de Cultivo', '+2 Sabedoria (temporário)'],
    experience: 20,
  },
  {
    id: 'strength_elixir',
    name: 'Elixir da Força',
    description: 'Aumenta temporariamente a força física.',
    cost: { gold: 150, spiritStones: 15 },
    requirements: { alchemy: 20 },
    effects: ['+10 Força (30 min)', '+5 Vitalidade (30 min)'],
    experience: 30,
  },
  {
    id: 'wisdom_tea',
    name: 'Chá da Sabedoria',
    description: 'Clareia a mente e aumenta a compreensão.',
    cost: { gold: 200, spiritStones: 20 },
    requirements: { alchemy: 30 },
    effects: ['+15 Sabedoria (1 hora)', '+10 Inteligência (1 hora)'],
    experience: 40,
  },
  {
    id: 'breakthrough_pill',
    name: 'Pílula de Avanço',
    description: 'Auxilia em momentos críticos de avanço de reino.',
    cost: { gold: 500, spiritStones: 50 },
    requirements: { alchemy: 50 },
    effects: ['+200 Progresso de Cultivo', 'Aumenta chance de sucesso em avanço'],
    experience: 100,
  },
  {
    id: 'immortal_elixir',
    name: 'Elixir Imortal',
    description: 'Lendário elixir que pode transformar um mortal.',
    cost: { gold: 2000, spiritStones: 200 },
    requirements: { alchemy: 80 },
    effects: ['+50 todos atributos', '+500 Progresso de Cultivo', 'Pequena chance de ganhar constituição'],
    experience: 500,
  },
];

const AlchemyPanel: React.FC = () => {
  const { character, updateCharacter } = useGame();
  const [message, setMessage] = useState('');
  const [crafting, setCrafting] = useState(false);

  if (!character) return null;

  const handleCraft = async (recipe: Recipe) => {
    if (crafting) return;

    // Verificar requisitos
    if (character.alchemy < recipe.requirements.alchemy) {
      setMessage(`Você precisa de Alquimia nível ${recipe.requirements.alchemy} para criar este item.`);
      return;
    }

    if (character.gold < recipe.cost.gold || character.spiritStones < recipe.cost.spiritStones) {
      setMessage('Recursos insuficientes!');
      return;
    }

    setCrafting(true);
    setMessage('');

    try {
      // Consumir recursos e ganhar experiência
      await updateCharacter({
        gold: character.gold - recipe.cost.gold,
        spiritStones: character.spiritStones - recipe.cost.spiritStones,
        alchemy: character.alchemy + recipe.experience,
      });

      setMessage(`✨ ${recipe.name} criado com sucesso! +${recipe.experience} XP de Alquimia`);
    } catch (error: any) {
      setMessage(`Erro: ${error.message}`);
    } finally {
      setCrafting(false);
    }
  };

  const alchemyBonus = character.faction?.bonus?.alchemy || 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">⚗️ Alquimia</h2>
        <p className="text-gray-400">
          Crie pílulas, elixires e outros itens alquímicos poderosos para auxiliar em sua jornada.
        </p>
      </div>

      {/* Nível de Alquimia */}
      <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 p-4 rounded-lg border border-green-500/30">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-white">Nível de Alquimia</h3>
            <p className="text-gray-400 text-sm">Bônus da Facção: +{alchemyBonus}</p>
          </div>
          <div className="text-3xl font-bold text-green-400">{character.alchemy}</div>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('Erro') || message.includes('insuficientes') || message.includes('precisa')
            ? 'bg-red-500/20 border border-red-500 text-red-300'
            : 'bg-green-500/20 border border-green-500 text-green-300'
        }`}>
          {message}
        </div>
      )}

      {/* Receitas */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">📜 Receitas Disponíveis</h3>
        <div className="space-y-4">
          {RECIPES.map((recipe) => {
            const canCraft = character.alchemy >= recipe.requirements.alchemy;
            const hasResources = character.gold >= recipe.cost.gold && character.spiritStones >= recipe.cost.spiritStones;

            return (
              <div
                key={recipe.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  canCraft
                    ? hasResources
                      ? 'border-green-500/50 bg-gray-700/50 hover:bg-gray-700'
                      : 'border-yellow-500/50 bg-gray-700/50'
                    : 'border-gray-600 bg-gray-800/50 opacity-60'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-white">{recipe.name}</h4>
                    <p className="text-gray-400 text-sm">{recipe.description}</p>
                  </div>
                  {!canCraft && (
                    <span className="bg-red-900/50 text-red-400 px-2 py-1 rounded text-xs">
                      Bloqueado
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Custo:</div>
                    <div className="text-sm">
                      <span className={character.gold >= recipe.cost.gold ? 'text-yellow-400' : 'text-red-400'}>
                        💰 {recipe.cost.gold} Ouro
                      </span>
                      <span className="mx-2">•</span>
                      <span className={character.spiritStones >= recipe.cost.spiritStones ? 'text-blue-400' : 'text-red-400'}>
                        💎 {recipe.cost.spiritStones} Pedras
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-gray-400 text-sm mb-1">Requisito:</div>
                    <div className={`text-sm ${canCraft ? 'text-green-400' : 'text-red-400'}`}>
                      Alquimia {recipe.requirements.alchemy}+
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-gray-400 text-sm mb-1">Efeitos:</div>
                  <div className="text-sm text-green-400">
                    {recipe.effects.map((effect, i) => (
                      <div key={i}>• {effect}</div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleCraft(recipe)}
                  disabled={!canCraft || !hasResources || crafting}
                  className={`w-full py-2 px-4 rounded-lg font-bold transition-all ${
                    canCraft && hasResources && !crafting
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {crafting ? 'Criando...' : canCraft ? (hasResources ? 'Criar' : 'Recursos Insuficientes') : 'Nível Insuficiente'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dicas */}
      <div className="bg-green-900/20 border border-green-500/30 p-4 rounded-lg">
        <h3 className="text-green-400 font-bold mb-2">💡 Dicas de Alquimia</h3>
        <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
          <li>Criar itens aumenta seu nível de Alquimia</li>
          <li>Níveis mais altos desbloqueiam receitas mais poderosas</li>
          <li>Pílulas podem fornecer bônus temporários ou permanentes</li>
          <li>A facção Guilda dos Artesãos possui grandes bônus em Alquimia</li>
          <li>Itens alquímicos são essenciais para avanços difíceis</li>
        </ul>
      </div>
    </div>
  );
};

export default AlchemyPanel;
