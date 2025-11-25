import React from 'react';
import { Character } from '../types';

interface CharacterStatsProps {
  character: Character;
}

const CharacterStats: React.FC<CharacterStatsProps> = ({ character }) => {
  const progressToNextLevel = character.cultivationProgress;
  const progressNeeded = 100 * Math.pow(1.5, character.level);
  const progressPercentage = (progressToNextLevel / progressNeeded) * 100;

  return (
    <div className="bg-gray-800/80 backdrop-blur-sm rounded-lg border border-purple-500/30 p-6 sticky top-24">
      <h2 className="text-2xl font-bold text-white mb-4 text-center border-b border-gray-700 pb-2">
        Estatísticas
      </h2>

      {/* Informações Principais */}
      <div className="space-y-3 mb-6">
        <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-3 rounded-lg">
          <div className="text-gray-400 text-sm">Nível</div>
          <div className="text-2xl font-bold text-yellow-400">{character.level}</div>
        </div>

        <div className="bg-gray-700/50 p-3 rounded-lg">
          <div className="text-gray-400 text-sm mb-1">Reino de Cultivo</div>
          <div className="text-purple-400 font-semibold">{character.cultivationRealm}</div>
        </div>

        <div className="bg-gray-700/50 p-3 rounded-lg">
          <div className="text-gray-400 text-sm mb-2">Progresso de Cultivo</div>
          <div className="w-full bg-gray-600 rounded-full h-4 mb-1">
            <div
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          <div className="text-xs text-gray-400 text-center">
            {progressToNextLevel.toFixed(0)} / {progressNeeded.toFixed(0)}
          </div>
        </div>

        <div className="bg-gray-700/50 p-3 rounded-lg">
          <div className="text-gray-400 text-sm mb-1">Família</div>
          <div className="text-green-400">{character.family.name}</div>
        </div>

        {character.constitution && (
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 p-3 rounded-lg border border-yellow-500/30">
            <div className="text-gray-400 text-sm mb-1">Constituição</div>
            <div className="text-yellow-400 font-semibold">{character.constitution.name}</div>
            <div className="text-xs text-gray-400 mt-1">{character.constitution.rarity}</div>
          </div>
        )}
      </div>

      {/* Atributos */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white mb-3 border-b border-gray-700 pb-2">
          Atributos
        </h3>
        <div className="space-y-2">
          {[
            { name: 'Força', value: character.strength, icon: '💪', color: 'text-red-400' },
            { name: 'Agilidade', value: character.agility, icon: '⚡', color: 'text-yellow-400' },
            { name: 'Inteligência', value: character.intelligence, icon: '🧠', color: 'text-blue-400' },
            { name: 'Sabedoria', value: character.wisdom, icon: '📿', color: 'text-purple-400' },
            { name: 'Vitalidade', value: character.vitality, icon: '❤️', color: 'text-green-400' },
          ].map((attr) => (
            <div key={attr.name} className="flex justify-between items-center bg-gray-700/50 p-2 rounded">
              <span className="text-gray-300 text-sm">
                {attr.icon} {attr.name}
              </span>
              <span className={`font-bold ${attr.color}`}>{attr.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Habilidades */}
      <div>
        <h3 className="text-lg font-bold text-white mb-3 border-b border-gray-700 pb-2">
          Habilidades
        </h3>
        <div className="space-y-2">
          {[
            { name: 'Alquimia', value: character.alchemy, icon: '⚗️', color: 'text-green-400' },
            { name: 'Forja', value: character.forging, icon: '⚒️', color: 'text-orange-400' },
            { name: 'Combate', value: character.combat, icon: '⚔️', color: 'text-red-400' },
          ].map((skill) => (
            <div key={skill.name} className="bg-gray-700/50 p-2 rounded">
              <div className="flex justify-between items-center mb-1">
                <span className="text-gray-300 text-sm">
                  {skill.icon} {skill.name}
                </span>
                <span className={`font-bold ${skill.color}`}>{skill.value}</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div
                  className={`bg-gradient-to-r ${
                    skill.name === 'Alquimia'
                      ? 'from-green-500 to-emerald-500'
                      : skill.name === 'Forja'
                      ? 'from-orange-500 to-red-500'
                      : 'from-red-500 to-pink-500'
                  } h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${Math.min((skill.value / 100) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CharacterStats;
