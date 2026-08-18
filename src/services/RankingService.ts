import { Game } from "../models/Game";

export interface PlayerRanking{
    player: string;
    kills: number;
}

export class RankingService{
    generateRanking(games: Game[]):  PlayerRanking[]{
        const ranking = new Map<string, number>();

        for(const game of games){
            for (const [player, kills] of game.kills){
                const currentKills = ranking.get(player) ?? 0;

                ranking.set(player, currentKills + kills);
            }
        }
        return Array.from(ranking.entries()).map(([player, kills])=>({
            player,
            kills,
        }))
        .sort((a, b) => b.kills - a.kills);
    }
}