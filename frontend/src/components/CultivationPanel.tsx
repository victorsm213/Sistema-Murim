import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';

const CultivationPanel: React.FC = () => {
  const { character, cultivate, isCultivating } = useGame();
  const [message, setMessage] = useState('');
  const [showAnimation, setShowAnimation] = useState(false);

  if (!character) return null;

  const handleCultivate = async () => {
    setShowAnimation(true);
    setMessage('');

    try {
      await cultivate();
      setMessage('Sessão de cultivo concluída com sucesso!');
    } catch (error: any) {
      setMessage(`Erro: ${error.message}`);
    } finally {
      setTimeout(() => setShowAnimation(false), 2000);
    }
  };

  const cultivationBonus = character.constitution?.cultivationBonus || 0;
  const totalCultivationGain = 10 + character.wisdom + cultivationBonus + (character.faction?.bonus?.cultivation || 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">🧘 Cultivo</h2>
        <p className="text-gray-400">
          Medite e absorva a energia espiritual para aumentar seu poder e avançar nos reinos do cultivo.
        </p>
      </div>

      {/* Reino Atual */}
      <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-6 rounded-lg border border-purple-500/30">
        <h3 className="text-xl font-bold text-white mb-3">Reino Atual</h3>
        <div className="text-3xl font-bold text-purple-400 mb-2">{character.cultivationRealm}</div>
        <div className="text-gray-300">Nível {character.level}</div>
      </div>

      {/* Bônus de Cultivo */}
      <div className="bg-gray-700/50 p-4 rounded-lg">
        <h3 className="text-lg font-bold text-white mb-3">Bônus de Cultivo</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Base:</span>
            <span className="text-green-400">+10</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Sabedoria:</span>
            <span className="text-green-400">+{character.wisdom}</span>
          </div>
          {character.faction && (
            <div className="flex justify-between">
              <span className="text-gray-400">Facção ({character.faction.name}):</span>
              <span className="text-green-400">+{character.faction.bonus.cultivation}</span>
            </div>
          )}
          {character.constitution && (
            <div className="flex justify-between">
              <span className="text-gray-400">Constituição ({character.constitution.name}):</span>
              <span className="text-yellow-400">+{cultivationBonus}</span>
            </div>
          )}
          <div className="border-t border-gray-600 pt-2 flex justify-between font-bold">
            <span className="text-white">Total por Sessão:</span>
            <span className="text-yellow-400">+{totalCultivationGain}</span>
          </div>
        </div>
      </div>

      {/* Botão de Cultivar */}
      <div className="text-center">
        <button
          onClick={handleCultivate}
          disabled={isCultivating}
          className={`w-full py-4 px-8 rounded-lg font-bold text-white text-xl transition-all transform ${
            isCultivating
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 hover:scale-105'
          } ${showAnimation ? 'animate-pulse' : ''}`}
        >
          {isCultivating ? '🧘 Cultivando...' : '🧘 Iniciar Cultivo'}
        </button>

        {message && (
          <div className={`mt-4 p-4 rounded-lg ${
            message.includes('Erro')
              ? 'bg-red-500/20 border border-red-500 text-red-300'
              : 'bg-green-500/20 border border-green-500 text-green-300'
          }`}>
            {message}
          </div>
        )}
      </div>

      {/* Dicas */}
      <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg">
        <h3 className="text-blue-400 font-bold mb-2">💡 Dicas de Cultivo</h3>
        <ul className="text-gray-300 text-sm space-y-1 list-disc list-inside">
          <li>Quanto maior sua Sabedoria, mais rápido você cultiva</li>
          <li>Constituições especiais aumentam significativamente a velocidade de cultivo</li>
          <li>Cada facção oferece bônus diferentes para o cultivo</li>
          <li>Ao acumular energia suficiente, você avançará de nível</li>
          <li>Níveis mais altos desbloqueiam novos reinos de cultivo</li>
        </ul>
      </div>

      {/* Informações sobre Reinos */}
      <div className="bg-gray-700/50 p-4 rounded-lg">
        <h3 className="text-white font-bold mb-3">📚 Reinos de Cultivo</h3>
        <div className="space-y-1 text-sm text-gray-300">
          <div>1. Reino Mortal</div>
          <div>2. Condensação de Qi</div>
          <div>3. Estabelecimento da Fundação</div>
          <div>4. Formação do Núcleo</div>
          <div>5. Alma Nascente</div>
          <div>6. Separação Espiritual</div>
          <div>7. Busca do Dao</div>
          <div>8. Ascensão Imortal</div>
        </div>
      </div>
    </div>
  );
};

export default CultivationPanel;
