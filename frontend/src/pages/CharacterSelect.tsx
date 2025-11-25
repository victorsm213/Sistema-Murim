import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { characterAPI } from '../services/api';
import { Character } from '../types';
import { useGame } from '../contexts/GameContext';
import { useAuth } from '../contexts/AuthContext';

const CharacterSelect: React.FC = () => {
  const navigate = useNavigate();
  const { setCharacter } = useGame();
  const { logout } = useAuth();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      const response = await characterAPI.getAll();
      setCharacters(response.data.characters);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCharacter = async (character: Character) => {
    try {
      const response = await characterAPI.getOne(character._id!);
      setCharacter(response.data.character);
      navigate('/game');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteCharacter = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja deletar este personagem?')) return;

    try {
      await characterAPI.delete(id);
      setCharacters(characters.filter((c) => c._id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        <div className="text-white text-2xl">Carregando personagens...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
      <div className="max-w-6xl mx-auto pt-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Selecione seu Cultivador</h1>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
          >
            Sair
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {characters.length === 0 ? (
          <div className="bg-gray-800/80 backdrop-blur-sm p-12 rounded-lg border border-purple-500/30 text-center">
            <p className="text-gray-300 text-xl mb-6">
              Você ainda não possui nenhum personagem.
            </p>
            <button
              onClick={() => navigate('/character-creation')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105"
            >
              Criar Primeiro Personagem
            </button>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {characters.map((character) => (
                <div
                  key={character._id}
                  className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30 hover:border-purple-500 transition-all cursor-pointer"
                  onClick={() => handleSelectCharacter(character)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{character.name}</h3>
                      <p className="text-purple-400 text-sm">{character.faction.name}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCharacter(character._id!);
                      }}
                      className="text-red-400 hover:text-red-300 text-2xl"
                    >
                      ×
                    </button>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-300">
                      <span>Nível:</span>
                      <span className="text-yellow-400 font-bold">{character.level}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Reino:</span>
                      <span className="text-purple-400">{character.cultivationRealm}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Família:</span>
                      <span>{character.family.name}</span>
                    </div>
                    {character.constitution && (
                      <div className="bg-purple-900/30 p-2 rounded mt-2">
                        <span className="text-yellow-400 text-xs">⭐ {character.constitution.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="text-gray-400">💰 {character.gold} ouro</div>
                      <div className="text-gray-400">💎 {character.spiritStones} pedras</div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Card para criar novo personagem */}
              <div
                onClick={() => navigate('/character-creation')}
                className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-lg border-2 border-dashed border-gray-600 hover:border-purple-500 transition-all cursor-pointer flex items-center justify-center min-h-[250px]"
              >
                <div className="text-center">
                  <div className="text-6xl text-gray-600 mb-2">+</div>
                  <p className="text-gray-400">Criar Novo Personagem</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/')}
            className="text-gray-500 hover:text-gray-400"
          >
            ← Voltar para o início
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelect;
