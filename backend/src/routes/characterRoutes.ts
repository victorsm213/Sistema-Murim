import express from 'express';
import {
  createCharacter,
  getCharacters,
  getCharacter,
  updateCharacter,
  cultivate,
  deleteCharacter,
} from '../controllers/characterController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas de personagem requerem autenticação
router.use(authMiddleware);

router.post('/', createCharacter);
router.get('/', getCharacters);
router.get('/:id', getCharacter);
router.put('/:id', updateCharacter);
router.post('/:id/cultivate', cultivate);
router.delete('/:id', deleteCharacter);

export default router;
