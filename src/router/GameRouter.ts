import {Router} from 'express';
import { GameController } from '../controllers/GameController';

const router = Router();

const gameController = new GameController();

router.get('/games/:id', gameController.getGameById);
router.get('/ranking', gameController.getRanking);
export default router;
