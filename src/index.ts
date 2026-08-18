import { readFileSync } from "node:fs";
import { QuakeLogParser } from "./parser/QuakeLogParser";
import { RankingService } from "./services/RankingService";

    const log = readFileSync(
        "desafio-dev-junior/games.log",
        "utf-8"
    );

    const parser = new QuakeLogParser();
    const games = parser.parse(log);

    console.log("----------------------");
    console.log("Log das partidas");
    console.log("----------------------");

    for (const game of games) {
        console.log(`Game ${game.id}`);
        console.log(`Total Kills: ${game.totalKills}`);
        console.log("Players:", Array.from(game.players));

        for (const [player, kills] of game.kills) {
            console.log(`  ${player}: ${kills}`);
        }

        console.log("----------------------");
    }

    const rankingService = new RankingService();
    const ranking = rankingService.generateRanking(games);

    console.log("Ranking geral");
    console.log("----------------------");

    for (const rank of ranking) {
        console.log(`${rank.player}: ${rank.kills}`);
    }