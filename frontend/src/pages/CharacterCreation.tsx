import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FACTIONS, FAMILIES, rollConstitution, CONSTITUTION_CHANCES } from '../data/gameData';
import { Constitution, Faction, Family, Rarity } from '../types';
import { characterAPI } from '../services/api';
import { useGame } from '../contexts/GameContext';

const CharacterCreation: React.FC = () => {
  const navigate = useNavigate();
  const { setCharacter } = useGame();

  const [step, setStep] = useState(1);
  const [characterData, setCharacterData] = useState({
    name: '',
    faction: null as Faction | null,
    family: null as Family | null,
    constitution: null as Constitution | null,
  });
  const [constitutionRolled, setConstitutionRolled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRollConstitution = () => {
    const rolled = rollConstitution();
    setCharacterData({ ...characterData, constitution: rolled });
    setConstitutionRolled(true);
  };

  const handleReroll = () => {
    if (window.confirm('Tem certeza que deseja rolar novamente? Você pode perder uma constituição melhor!')) {
      handleRollConstitution();
    }
  };

  const handleSubmit = async () => {
    if (!characterData.name || !characterData.faction || !characterData.family) {
      setError('Por favor, complete todos os campos obrigatórios');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await characterAPI.create(characterData);
      setCharacter(response.data.character);
      navigate('/game');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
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
      [Rarity.COMUM]: 'bg-gray-700/50 border-gray-500',
      [Rarity.INCOMUM]: 'bg-green-900/30 border-green-500',
      [Rarity.RARO]: 'bg-blue-900/30 border-blue-500',
      [Rarity.EPICO]: 'bg-purple-900/30 border-purple-500',
      [Rarity.LENDARIO]: 'bg-yellow-900/30 border-yellow-500',
      [Rarity.MITICO]: 'bg-red-900/30 border-red-500',
    };
    return colors[rarity];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-white mb-2">Criação de Cultivador</h1>
          <p className="text-gray-400">Etapa {step} de 4</p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Step 1: Nome */}
        {step === 1 && (
          <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-lg border border-purple-500/30">
            <h2 className="text-2xl font-bold text-white mb-4">Escolha seu Nome</h2>
            <input
              type="text"
              value={characterData.name}
              onChange={(e) => setCharacterData({ ...characterData, name: e.target.value })}
              placeholder="Digite o nome do seu cultivador"
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500 mb-4"
              minLength={3}
              maxLength={20}
            />
            <button
              onClick={() => setStep(2)}
              disabled={characterData.name.length < 3}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Próximo
            </button>
          </div>
        )}

        {/* Step 2: Facção */}
        {step === 2 && (
          <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-lg border border-purple-500/30">
            <h2 className="text-2xl font-bold text-white mb-4">Escolha sua Facção</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {FACTIONS.map((faction) => (
                <div
                  key={faction.id}
                  onClick={() => setCharacterData({ ...characterData, faction })}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    characterData.faction?.id === faction.id
                      ? 'border-purple-500 bg-purple-900/30'
                      : 'border-gray-600 bg-gray-700/50 hover:border-purple-400'
                  }`}
                >
                  <h3 className="text-xl font-bold text-white mb-2">{faction.name}</h3>
                  <p className="text-gray-300 text-sm mb-3">{faction.description}</p>
                  <div className="text-xs text-gray-400">
                    <div>Cultivo: +{faction.bonus.cultivation}</div>
                    <div>Combate: +{faction.bonus.combat}</div>
                    <div>Alquimia: +{faction.bonus.alchemy}</div>
                    <div>Forja: +{faction.bonus.forging}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!characterData.faction}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próximo
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Família */}
        {step === 3 && (
          <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-lg border border-purple-500/30">
            <h2 className="text-2xl font-bold text-white mb-4">Escolha sua Família</h2>
            <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
              {FAMILIES.map((family) => (
                <div
                  key={family.id}
                  onClick={() => setCharacterData({ ...characterData, family })}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    characterData.family?.id === family.id
                      ? 'border-purple-500 bg-purple-900/30'
                      : 'border-gray-600 bg-gray-700/50 hover:border-purple-400'
                  }`}
                >
                  <h3 className="text-xl font-bold text-white mb-2">{family.name}</h3>
                  <p className="text-gray-300 text-sm mb-3">{family.description}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <div className="text-green-400 font-semibold mb-1">Vantagens:</div>
                      {family.advantages.map((adv, i) => (
                        <div key={i} className="text-gray-300">• {adv}</div>
                      ))}
                    </div>
                    <div>
                      <div className="text-red-400 font-semibold mb-1">Desvantagens:</div>
                      {family.disadvantages.map((dis, i) => (
                        <div key={i} className="text-gray-300">• {dis}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStep(2)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={!characterData.family}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próximo
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Constituição */}
        {step === 4 && (
          <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-lg border border-purple-500/30">
            <h2 className="text-2xl font-bold text-white mb-4">Constituição Especial</h2>

            {!constitutionRolled ? (
              <div className="text-center">
                <p className="text-gray-300 mb-6">
                  Hora de descobrir se você nasceu com uma constituição especial!
                  Algumas são extremamente raras e poderosas.
                </p>

                <div className="bg-gray-700/50 p-4 rounded-lg mb-6">
                  <h3 className="text-white font-bold mb-2">Chances:</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                    {Object.entries(CONSTITUTION_CHANCES).map(([rarity, chance]) => (
                      <div key={rarity} className={`${getRarityColor(rarity as Rarity)}`}>
                        {rarity}: {(chance * 100).toFixed(2)}%
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleRollConstitution}
                  className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105"
                >
                  🎲 Rolar Constituição
                </button>
              </div>
            ) : (
              <div>
                {characterData.constitution ? (
                  <div className={`p-6 rounded-lg border-2 ${getRarityBg(characterData.constitution.rarity)} mb-4`}>
                    <div className={`text-2xl font-bold mb-2 ${getRarityColor(characterData.constitution.rarity)}`}>
                      {characterData.constitution.name}
                    </div>
                    <div className={`text-sm mb-3 ${getRarityColor(characterData.constitution.rarity)}`}>
                      {characterData.constitution.rarity}
                    </div>
                    <p className="text-gray-300 mb-4">{characterData.constitution.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-green-400 font-semibold mb-2">Vantagens:</div>
                        {characterData.constitution.advantages.map((adv, i) => (
                          <div key={i} className="text-gray-300 text-sm">• {adv}</div>
                        ))}
                      </div>
                      <div>
                        <div className="text-red-400 font-semibold mb-2">Desvantagens:</div>
                        {characterData.constitution.disadvantages.map((dis, i) => (
                          <div key={i} className="text-gray-300 text-sm">• {dis}</div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-700/50 p-3 rounded">
                      <div className="text-purple-400 font-semibold mb-1">Habilidade Especial:</div>
                      <div className="text-gray-300 text-sm">{characterData.constitution.specialAbility}</div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-700/50 p-6 rounded-lg border-2 border-gray-500 mb-4 text-center">
                    <div className="text-xl font-bold text-gray-400 mb-2">
                      Corpo Mortal Comum
                    </div>
                    <p className="text-gray-400">
                      Você não nasceu com uma constituição especial. Mas não desanime!
                      Muitos cultivadores lendários começaram sem nenhuma vantagem especial.
                    </p>
                  </div>
                )}

                <div className="flex gap-2 mb-4">
                  <button
                    onClick={handleReroll}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
                  >
                    🎲 Rolar Novamente
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setStep(3);
                      setConstitutionRolled(false);
                    }}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Criando...' : '✅ Criar Personagem'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CharacterCreation;
