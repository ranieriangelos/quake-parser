import {Request, Response} from 'express';
import {GameService} from '../services/GameService';

    export class GameController{
        private readonly gameService: GameService;

        constructor(){
            this.gameService = new GameService();
        }

        getGameById = (req: Request, res: Response): void =>{
            const id = Number(req.params.id);

            if(Number.isNaN(id)){
                res.status(400).json({
                    error:'Id do jogo inválido',
                });

                return;
            }

            const game = this.gameService.getGameById(id);

            if(!game){
                res.status(404).json({
                    error: 'Jogo nao encontrado',
                });

                return;
            }

            res.json({
                game: game.id,
                total_kills: game.totalKills,
                players: Array.from(game.players),
                kills: Object.fromEntries(game.kills),
            });
        };

        getRanking = (_req: Request, res: Response): void =>{
            const ranking = this.gameService.getRanking();

            res.json(ranking);
        }
    }
