import { readFileSync } from "node:fs";
import {Game} from '../models/Game'
import { QuakeLogParser } from "../parser/QuakeLogParser";
import {PlayerRanking, RankingService} from './RankingService'

export class GameService{
    private readonly parser: QuakeLogParser;
    private readonly rankingService: RankingService;

    constructor(){
        this.parser = new QuakeLogParser();
        this.rankingService = new RankingService();
    }

    getGames(): Game[]{
        const log= readFileSync(
            'desafio-dev-junior/games.log',
            'utf-8'
        );

        return this.parser.parse(log);
    }

    getGameById(id: number): Game | undefined{
        const games = this.getGames();
        return games.find((game) => game.id === id);
    }

    getRanking(): PlayerRanking[]{
        const games = this.getGames();

        return this.rankingService.generateRanking(games);
        
    }
    
    getReport(): void {
        const games = this.getGames();

        for (const game of games) {
            console.log(`game_${game.id}:`);
            console.log({
                total_kills: game.totalKills,
                players: Array.from(game.players),
                kills: Object.fromEntries(game.kills),
            });
        }
        
        const ranking = this.getRanking();
        console.log(ranking);
    }

}
