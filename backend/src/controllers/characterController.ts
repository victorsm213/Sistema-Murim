import { Request, Response } from 'express';
import Character from '../models/Character.js';
import User from '../models/User.js';
import { AuthRequest } from '../middleware/auth.js';

export const createCharacter = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { name, faction, family, constitution } = req.body;

    // Validações
    if (!name || !faction || !family) {
      res.status(400).json({ message: 'Nome, facção e família são obrigatórios.' });
      return;
    }

    // Verificar se o nome já existe para este usuário
    const existingCharacter = await Character.findOne({ userId, name });
    if (existingCharacter) {
      res.status(400).json({ message: 'Você já possui um personagem com este nome.' });
      return;
    }

    // Aplicar bônus da família aos recursos iniciais
    const startingGold = 100 + (family.startingResources?.gold || 0);
    const startingSpiritStones = 10 + (family.startingResources?.spiritStones || 0);

    // Aplicar bônus da constituição aos atributos iniciais
    const constitutionBonus = constitution ? constitution.cultivationBonus : 0;

    // Criar personagem
    const character = new Character({
      userId,
      name,
      faction,
      family,
      constitution: constitution || null,

      // Recursos iniciais baseados na família
      gold: startingGold,
      spiritStones: startingSpiritStones,

      // Atributos base com bônus da constituição
      strength: 10 + Math.floor(constitutionBonus / 5),
      agility: 10 + Math.floor(constitutionBonus / 5),
      intelligence: 10 + Math.floor(constitutionBonus / 5),
      wisdom: 10 + Math.floor(constitutionBonus / 5),
      vitality: 10 + Math.floor(constitutionBonus / 5),
    });

    await character.save();

    // Adicionar personagem ao usuário
    await User.findByIdAndUpdate(userId, {
      $push: { characters: character._id },
    });

    res.status(201).json({
      message: 'Personagem criado com sucesso!',
      character,
    });
  } catch (error) {
    console.error('Erro ao criar personagem:', error);
    res.status(500).json({ message: 'Erro ao criar personagem.' });
  }
};

export const getCharacters = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;

    const characters = await Character.find({ userId });

    res.json({ characters });
  } catch (error) {
    console.error('Erro ao buscar personagens:', error);
    res.status(500).json({ message: 'Erro ao buscar personagens.' });
  }
};

export const getCharacter = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const character = await Character.findOne({ _id: id, userId });

    if (!character) {
      res.status(404).json({ message: 'Personagem não encontrado.' });
      return;
    }

    res.json({ character });
  } catch (error) {
    console.error('Erro ao buscar personagem:', error);
    res.status(500).json({ message: 'Erro ao buscar personagem.' });
  }
};

export const updateCharacter = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;
    const updates = req.body;

    const character = await Character.findOneAndUpdate(
      { _id: id, userId },
      { $set: updates },
      { new: true }
    );

    if (!character) {
      res.status(404).json({ message: 'Personagem não encontrado.' });
      return;
    }

    res.json({
      message: 'Personagem atualizado com sucesso!',
      character,
    });
  } catch (error) {
    console.error('Erro ao atualizar personagem:', error);
    res.status(500).json({ message: 'Erro ao atualizar personagem.' });
  }
};

export const cultivate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const character = await Character.findOne({ _id: id, userId });

    if (!character) {
      res.status(404).json({ message: 'Personagem não encontrado.' });
      return;
    }

    // Lógica de cultivo
    const cultivationGain = 10 + character.wisdom + (character.constitution ? character.constitution.cultivationBonus : 0);
    character.cultivationProgress += cultivationGain;
    character.experience += Math.floor(cultivationGain / 2);

    // Verificar avanço de reino
    const progressNeeded = 100 * Math.pow(1.5, character.level);
    if (character.cultivationProgress >= progressNeeded) {
      character.cultivationProgress = 0;
      character.level += 1;

      // Aumentar atributos
      character.strength += 5;
      character.agility += 5;
      character.intelligence += 5;
      character.wisdom += 5;
      character.vitality += 5;

      await character.save();

      res.json({
        message: `Parabéns! Você avançou para o nível ${character.level}!`,
        character,
        levelUp: true,
      });
      return;
    }

    await character.save();

    res.json({
      message: 'Sessão de cultivo concluída!',
      character,
      cultivationGain,
      levelUp: false,
    });
  } catch (error) {
    console.error('Erro ao cultivar:', error);
    res.status(500).json({ message: 'Erro ao cultivar.' });
  }
};

export const deleteCharacter = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    const character = await Character.findOneAndDelete({ _id: id, userId });

    if (!character) {
      res.status(404).json({ message: 'Personagem não encontrado.' });
      return;
    }

    // Remover personagem do usuário
    await User.findByIdAndUpdate(userId, {
      $pull: { characters: character._id },
    });

    res.json({ message: 'Personagem deletado com sucesso!' });
  } catch (error) {
    console.error('Erro ao deletar personagem:', error);
    res.status(500).json({ message: 'Erro ao deletar personagem.' });
  }
};
