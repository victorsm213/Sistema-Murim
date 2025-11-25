import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { Rarity } from '../types';

interface Blueprint {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'accessory';
  rarity: Rarity;
  description: string;
  cost: { gold: number; spiritStones: number };
  requirements: { forging: number };
  stats: { stat: string; value: number }[];
  experience: number;
}

const BLUEPRINTS: Blueprint[] = [
  {
    id: 'iron_sword',
    name: 'Espada de Ferro',
    type: 'weapon',
    rarity: Rarity.COMUM,
    description: 'Uma espada básica de ferro. Perfeita para iniciantes.',
    cost: { gold: 100, spiritStones: 10 },
    requirements: { forging: 0 },
    stats: [
      { stat: 'Força', value: 5 },
      { stat: 'Combate', value: 3 },
    ],
    experience: 10,
  },
  {
    id: 'steel_armor',
    name: 'Armadura de Aço',
    type: 'armor',
    rarity: Rarity.INCOMUM,
    description: 'Armadura resistente de aço refinado.',
    cost: { gold: 200, spiritStones: 20 },
    requirements: { forging: 15 },
    stats: [
      { stat: 'Vitalidade', value: 10 },
      { stat: 'Defesa', value: 15 },
    ],
    experience: 25,
  },
  {
    id: 'spirit_blade',
    name: 'Lâmina Espiritual',
    type: 'weapon',
    rarity: Rarity.RARO,
    description: 'Espada imbuída com energia espiritual.',
    cost: { gold: 500, spiritStones: 50 },
    requirements: { forging: 30 },
    stats: [
      { stat: 'Força', value: 15 },
      { stat: 'Inteligência', value: 10 },
      { stat: 'Combate', value: 10 },
    ],
    experience: 50,
  },
  {
    id: 'jade_pendant',
    name: 'Pingente de Jade',
    type: 'accessory',
    rarity: Rarity.RARO,
    description: 'Amuleto de jade que aumenta a velocidade de cultivo.',
    cost: { gold: 400, spiritStones: 40 },
    requirements: { forging: 25 },
    stats: [
      { stat: 'Sabedoria', value: 8 },
      { stat: 'Vitalidade', value: 5 },
    ],
    experience: 40,
  },
  {
    id: 'dragon_scale_armor',
    name: 'Armadura de Escamas de Dragão',
    type: 'armor',
    rarity: Rarity.EPICO,
    description: 'Armadura forjada com escamas de dragão verdadeiro.',
    cost: { gold: 1500, spiritStones: 150 },
    requirements: { forging: 60 },
    stats: [
      { stat: 'Vitalidade', value: 25 },
      { stat: 'Força', value: 15 },
      { stat: 'Defesa', value: 40 },
    ],
    experience: 150,
  },
  {
    id: 'immortal_sword',
    name: 'Espada Imortal',
    type: 'weapon',
    rarity: Rarity.LENDARIO,
    description: 'Espada lendária capaz de cortar o próprio céu.',
    cost: { gold: 5000, spiritStones: 500 },
    requirements: { forging: 90 },
    stats: [
      { stat: 'Força', value: 50 },
      { stat: 'Agilidade', value: 30 },
      { stat: 'Combate', value: 40 },
      { stat: 'Inteligência', value: 20 },
    ],
    experience: 500,
  },
];

const ForgingPanel: React.FC = () => {
  const { character, updateCharacter } = useGame();
  const [message, setMessage] = useState('');
  const [forging, setForging] = useState(false);
  const [filter, setFilter] = useState<'all' | 'weapon' | 'armor' | 'accessory'>('all');

  if (!character) return null;

  const handleForge = async (blueprint: Blueprint) => {
    if (forging) return;

    // Verificar requisitos
    if (character.forging < blueprint.requirements.forging) {
      setMessage(`Você precisa de Forja nível ${blueprint.requirements.forging} para criar este item.`);
      return;
    }

    if (character.gold < blueprint.cost.gold || character.spiritStones < blueprint.cost.spiritStones) {
      setMessage('Recursos insuficientes!');
      return;
    }

    setForging(true);
    setMessage('');

    try {
      // Consumir recursos e ganhar experiência
      await updateCharacter({
        gold: character.gold - blueprint.cost.gold,
        spiritStones: character.spiritStones - blueprint.cost.spiritStones,
        forging: character.forging + blueprint.experience,
      });

      setMessage(`🔨 ${blueprint.name} forjado com sucesso! +${blueprint.experience} XP de Forja`);
    } catch (error: any) {
      setMessage(`Erro: ${error.message}`);
    } finally {
      setForging(false);
    }
  };

  const getRarityColor = (rarity: Rarity) => {
    const colors = {
      [Rarity.COMUM]: 'text-gray-400',
      [Rarity.INCOMUM]: 'text-green-400',
      [Rarity.RARO]: 'text-blue-400',
      [Rarity.EPICO]: 'text-purple-400',
      [Rarity.LENDARIO]: 'text-yellow-400',
      [Rarity.MITICO]: 'text-red-400',
    };
    return colors[rarity];
  };

  const getRarityBg = (rarity: Rarity) => {
    const colors = {
      [Rarity.COMUM]: 'border-gray-500/50',
      [Rarity.INCOMUM]: 'border-green-500/50',
      [Rarity.RARO]: 'border-blue-500/50',
      [Rarity.EPICO]: 'border-purple-500/50',
      [Rarity.LENDARIO]: 'border-yellow-500/50',
      [Rarity.MITICO]: 'border-red-500/50',
    };
    return colors[rarity];
  };

  const forgingBonus = character.faction?.bonus?.forging || 0;
  const filteredBlueprints = filter === 'all' ? BLUEPRINTS : BLUEPRINTS.filter(b => b.type === filter);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">⚒️ Forja</h2>
        <p className="text-gray-400">
          Forje armas, armaduras e acessórios poderosos para aumentar seu poder em combate.
        </p>
      </div>

      {/* Nível de Forja */}
      <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 p-4 rounded-lg border border-orange-500/30">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-white">Nível de Forja</h3>
            <p className="text-gray-400 text-sm">Bônus da Facção: +{forgingBonus}</p>
          </div>
          <div className="text-3xl font-bold text-orange-400">{character.forging}</div>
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

      {/* Filtros */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filter === 'all'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setFilter('weapon')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filter === 'weapon'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
          }`}
        >
          ⚔️ Armas
        </button>
        <button
          onClick={() => setFilter('armor')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filter === 'armor'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
          }`}
        >
          🛡️ Armaduras
        </button>
        <button
          onClick={() => setFilter('accessory')}
          className={`px-4 py-2 rounded-lg font-bold transition-all ${
            filter === 'accessory'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
          }`}
        >
          💍 Acessórios
        </button>
      </div>

      {/* Blueprints */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">📋 Projetos Disponíveis</h3>
        <div className="space-y-4">
          {filteredBlueprints.map((blueprint) => {
            const canForge = character.forging >= blueprint.requirements.forging;
            const hasResources = character.gold >= blueprint.cost.gold && character.spiritStones >= blueprint.cost.spiritStones;

            return (
              <div
                key={blueprint.id}
                className={`p-4 rounded-lg border-2 transition-all ${getRarityBg(blueprint.rarity)} ${
                  canForge
                    ? hasResources
                      ? 'bg-gray-700/50 hover:bg-gray-700'
                      : 'bg-gray-700/50'
                    : 'bg-gray-800/50 opacity-60'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className={`text-lg font-bold ${getRarityColor(blueprint.rarity)}`}>
                      {blueprint.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{blueprint.description}</p>
                    <p className={`text-xs ${getRarityColor(blueprint.rarity)} mt-1`}>
                      {blueprint.rarity} • {blueprint.type === 'weapon' ? '⚔️ Arma' : blueprint.type === 'armor' ? '🛡️ Armadura' : '💍 Acessório'}
                    </p>
                  </div>
                  {!canForge && (
                    <span className="bg-red-900/50 text-red-400 px-2 py-1 rounded text-xs">
                      Bloqueado
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <div className="text-gray-400 text-sm mb-1">Custo:</div>
                    <div className="text-sm">
                      <span className={character.gold >= blueprint.cost.gold ? 'text-yellow-400' : 'text-red-400'}>
                        💰 {blueprint.cost.gold} Ouro
                      </span>
                      <span className="mx-2">•</span>
                      <span className={character.spiritStones >= blueprint.cost.spiritStones ? 'text-blue-400' : 'text-red-400'}>
                        💎 {blueprint.cost.spiritStones} Pedras
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-gray-400 text-sm mb-1">Requisito:</div>
                    <div className={`text-sm ${canForge ? 'text-green-400' : 'text-red-400'}`}>
                      Forja {blueprint.requirements.forging}+
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-gray-400 text-sm mb-1">Atributos:</div>
                  <div className="flex flex-wrap gap-2">
                    {blueprint.stats.map((stat, i) => (
                      <div key={i} className="bg-gray-800/50 px-3 py-1 rounded text-sm text-green-400">
                        +{stat.value} {stat.stat}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleForge(blueprint)}
                  disabled={!canForge || !hasResources || forging}
                  className={`w-full py-2 px-4 rounded-lg font-bold transition-all ${
                    canForge && hasResources && !forging
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {forging ? 'Forjando...' : canForge ? (hasResources ? 'Forjar' : 'Recursos Insuficientes') : 'Nível Insuficiente'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dicas */}
      <div className="bg-orange-900/20 border border-orange-500/30 p-4 rounded-lg">
        <h3 className="text-orange-400 font-bold mb-2">💡 Dicas de Forja</h3>
        <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
          <li>Forjar itens aumenta seu nível de Forja</li>
          <li>Itens de raridade maior concedem mais experiência</li>
          <li>Equipamentos melhoram significativamente seu poder em combate</li>
          <li>A facção Guilda dos Artesãos possui grandes bônus em Forja</li>
          <li>Itens raros e épicos são essenciais para desafios difíceis</li>
        </ul>
      </div>
    </div>
  );
};

export default ForgingPanel;
