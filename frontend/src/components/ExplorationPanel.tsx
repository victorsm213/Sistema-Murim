import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';

interface Location {
  id: string;
  name: string;
  description: string;
  type: 'city' | 'forest' | 'mountain' | 'cave' | 'sect' | 'dungeon';
  level: number;
  rewards: {
    gold: { min: number; max: number };
    spiritStones: { min: number; max: number };
    experience: { min: number; max: number };
  };
  danger: 'baixo' | 'médio' | 'alto' | 'extremo';
  icon: string;
}

const LOCATIONS: Location[] = [
  {
    id: 'starter_city',
    name: 'Cidade Inicial',
    description: 'Uma cidade pacífica onde cultivadores iniciantes começam sua jornada.',
    type: 'city',
    level: 1,
    rewards: {
      gold: { min: 10, max: 50 },
      spiritStones: { min: 1, max: 5 },
      experience: { min: 5, max: 15 },
    },
    danger: 'baixo',
    icon: '🏘️',
  },
  {
    id: 'bamboo_forest',
    name: 'Floresta de Bambu',
    description: 'Uma floresta tranquila, lar de bestas espirituais de baixo nível.',
    type: 'forest',
    level: 3,
    rewards: {
      gold: { min: 20, max: 80 },
      spiritStones: { min: 5, max: 15 },
      experience: { min: 15, max: 40 },
    },
    danger: 'baixo',
    icon: '🎋',
  },
  {
    id: 'misty_mountains',
    name: 'Montanhas Nebulosas',
    description: 'Montanhas cobertas de névoa espiritual. Perfeitas para cultivo.',
    type: 'mountain',
    level: 5,
    rewards: {
      gold: { min: 50, max: 150 },
      spiritStones: { min: 10, max: 30 },
      experience: { min: 30, max: 80 },
    },
    danger: 'médio',
    icon: '⛰️',
  },
  {
    id: 'spirit_cave',
    name: 'Caverna Espiritual',
    description: 'Caverna rica em energia espiritual, mas guardada por bestas perigosas.',
    type: 'cave',
    level: 8,
    rewards: {
      gold: { min: 100, max: 300 },
      spiritStones: { min: 20, max: 60 },
      experience: { min: 60, max: 150 },
    },
    danger: 'médio',
    icon: '🕳️',
  },
  {
    id: 'ancient_sect',
    name: 'Ruínas da Seita Antiga',
    description: 'Ruínas de uma seita poderosa. Tesouros aguardam os corajosos.',
    type: 'sect',
    level: 12,
    rewards: {
      gold: { min: 200, max: 600 },
      spiritStones: { min: 40, max: 120 },
      experience: { min: 120, max: 300 },
    },
    danger: 'alto',
    icon: '🏛️',
  },
  {
    id: 'forbidden_forest',
    name: 'Floresta Proibida',
    description: 'Uma floresta sombria onde até cultivadores experientes temem entrar.',
    type: 'forest',
    level: 15,
    rewards: {
      gold: { min: 300, max: 900 },
      spiritStones: { min: 60, max: 180 },
      experience: { min: 180, max: 450 },
    },
    danger: 'alto',
    icon: '🌲',
  },
  {
    id: 'dragon_peak',
    name: 'Pico do Dragão',
    description: 'O ponto mais alto da região. Dizem que dragões habitaram aqui.',
    type: 'mountain',
    level: 20,
    rewards: {
      gold: { min: 500, max: 1500 },
      spiritStones: { min: 100, max: 300 },
      experience: { min: 300, max: 750 },
    },
    danger: 'extremo',
    icon: '🐉',
  },
  {
    id: 'demon_dungeon',
    name: 'Masmorra Demoníaca',
    description: 'Uma masmorra infestada de demônios. Apenas para os mais fortes.',
    type: 'dungeon',
    level: 25,
    rewards: {
      gold: { min: 1000, max: 3000 },
      spiritStones: { min: 200, max: 600 },
      experience: { min: 600, max: 1500 },
    },
    danger: 'extremo',
    icon: '😈',
  },
];

const ExplorationPanel: React.FC = () => {
  const { character, updateCharacter } = useGame();
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [exploring, setExploring] = useState(false);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<any>(null);

  if (!character) return null;

  const handleExplore = async (location: Location) => {
    if (exploring) return;

    if (character.level < location.level) {
      setMessage(`Você precisa ser nível ${location.level} para explorar este local!`);
      return;
    }

    setExploring(true);
    setMessage('Explorando...');
    setResult(null);

    // Simular exploração
    setTimeout(async () => {
      try {
        // Calcular recompensas aleatórias
        const goldGained = Math.floor(
          Math.random() * (location.rewards.gold.max - location.rewards.gold.min) +
            location.rewards.gold.min
        );
        const stonesGained = Math.floor(
          Math.random() * (location.rewards.spiritStones.max - location.rewards.spiritStones.min) +
            location.rewards.spiritStones.min
        );
        const expGained = Math.floor(
          Math.random() * (location.rewards.experience.max - location.rewards.experience.min) +
            location.rewards.experience.min
        );

        // Atualizar personagem
        await updateCharacter({
          gold: character.gold + goldGained,
          spiritStones: character.spiritStones + stonesGained,
          experience: character.experience + expGained,
          combat: character.combat + Math.floor(expGained / 10),
        });

        setResult({
          gold: goldGained,
          spiritStones: stonesGained,
          experience: expGained,
        });
        setMessage(`Exploração concluída com sucesso em ${location.name}!`);
      } catch (error: any) {
        setMessage(`Erro: ${error.message}`);
      } finally {
        setExploring(false);
      }
    }, 2000);
  };

  const getDangerColor = (danger: string) => {
    const colors = {
      baixo: 'text-green-400',
      médio: 'text-yellow-400',
      alto: 'text-orange-400',
      extremo: 'text-red-400',
    };
    return colors[danger as keyof typeof colors];
  };

  const getDangerBg = (danger: string) => {
    const colors = {
      baixo: 'border-green-500/50',
      médio: 'border-yellow-500/50',
      alto: 'border-orange-500/50',
      extremo: 'border-red-500/50',
    };
    return colors[danger as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">🗺️ Exploração</h2>
        <p className="text-gray-400">
          Explore diversos locais, derrote bestas espirituais e colete tesouros valiosos.
        </p>
      </div>

      {/* Status */}
      <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 p-4 rounded-lg border border-blue-500/30">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-gray-400 text-sm">Nível</div>
            <div className="text-2xl font-bold text-yellow-400">{character.level}</div>
          </div>
          <div>
            <div className="text-gray-400 text-sm">Poder de Combate</div>
            <div className="text-2xl font-bold text-red-400">{character.combat}</div>
          </div>
          <div>
            <div className="text-gray-400 text-sm">Localização Atual</div>
            <div className="text-sm font-bold text-blue-400">{character.currentLocation}</div>
          </div>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('Erro') || message.includes('precisa')
            ? 'bg-red-500/20 border border-red-500 text-red-300'
            : message.includes('Explorando')
            ? 'bg-blue-500/20 border border-blue-500 text-blue-300'
            : 'bg-green-500/20 border border-green-500 text-green-300'
        }`}>
          {message}
          {result && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="bg-gray-800/50 p-2 rounded text-center">
                <div className="text-yellow-400 font-bold">💰 {result.gold}</div>
                <div className="text-xs text-gray-400">Ouro</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-center">
                <div className="text-blue-400 font-bold">💎 {result.spiritStones}</div>
                <div className="text-xs text-gray-400">Pedras</div>
              </div>
              <div className="bg-gray-800/50 p-2 rounded text-center">
                <div className="text-purple-400 font-bold">⭐ {result.experience}</div>
                <div className="text-xs text-gray-400">XP</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mini Mapa */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">🗺️ Mapa do Mundo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LOCATIONS.map((location) => {
            const canExplore = character.level >= location.level;

            return (
              <div
                key={location.id}
                onClick={() => !exploring && setSelectedLocation(location)}
                className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${getDangerBg(location.danger)} ${
                  selectedLocation?.id === location.id
                    ? 'bg-blue-900/30 ring-2 ring-blue-500'
                    : canExplore
                    ? 'bg-gray-700/50 hover:bg-gray-700'
                    : 'bg-gray-800/50 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="text-4xl">{location.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-white">{location.name}</h4>
                    <p className="text-gray-400 text-sm">{location.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div>
                    <span className="text-gray-400">Nível Requerido: </span>
                    <span className={canExplore ? 'text-green-400' : 'text-red-400'}>
                      {location.level}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Perigo: </span>
                    <span className={getDangerColor(location.danger)}>{location.danger}</span>
                  </div>
                </div>

                <div className="bg-gray-800/50 p-2 rounded mb-3">
                  <div className="text-xs text-gray-400 mb-1">Recompensas:</div>
                  <div className="text-xs space-y-1">
                    <div className="text-yellow-400">
                      💰 {location.rewards.gold.min}-{location.rewards.gold.max} Ouro
                    </div>
                    <div className="text-blue-400">
                      💎 {location.rewards.spiritStones.min}-{location.rewards.spiritStones.max} Pedras
                    </div>
                    <div className="text-purple-400">
                      ⭐ {location.rewards.experience.min}-{location.rewards.experience.max} XP
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleExplore(location);
                  }}
                  disabled={!canExplore || exploring}
                  className={`w-full py-2 px-4 rounded-lg font-bold transition-all ${
                    canExplore && !exploring
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {exploring
                    ? '⏳ Explorando...'
                    : canExplore
                    ? '🚀 Explorar'
                    : `🔒 Nível ${location.level} Necessário`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dicas */}
      <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg">
        <h3 className="text-blue-400 font-bold mb-2">💡 Dicas de Exploração</h3>
        <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
          <li>Locais de nível mais alto oferecem recompensas melhores</li>
          <li>Seu poder de combate aumenta ao explorar e derrotar inimigos</li>
          <li>Locais de perigo extremo podem oferecer itens raros</li>
          <li>Certifique-se de estar preparado antes de explorar áreas perigosas</li>
          <li>Explorar aumenta sua experiência em combate</li>
        </ul>
      </div>
    </div>
  );
};

export default ExplorationPanel;
