import React, { createContext, useState, useContext, useEffect } from 'react';
import { Character, GameContextType } from '../types';
import { characterAPI } from '../services/api';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isCultivating, setIsCultivating] = useState(false);

  const updateCharacter = async (updates: Partial<Character>) => {
    if (!character?._id) return;

    try {
      const response = await characterAPI.update(character._id, updates);
      setCharacter(response.data.character);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao atualizar personagem');
    }
  };

  const cultivate = async () => {
    if (!character?._id || isCultivating) return;

    setIsCultivating(true);
    try {
      const response = await characterAPI.cultivate(character._id);
      setCharacter(response.data.character);

      if (response.data.levelUp) {
        alert(response.data.message);
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao cultivar');
    } finally {
      setIsCultivating(false);
    }
  };

  return (
    <GameContext.Provider
      value={{
        character,
        setCharacter,
        updateCharacter,
        cultivate,
        isCultivating,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de um GameProvider');
  }
  return context;
};
