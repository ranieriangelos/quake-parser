import { readFileSync } from "node:fs";
import {QuakeLogParser} from './parser/QuakeLogParser';

const log = readFileSync('desafio-dev-junior/games.log', 'utf-8');

const parser = new QuakeLogParser();

const games = parser.parse(log);

for(const game of games){
    console.log(`Game ${game.id}`);
    console.log(`Total Kills ${game.totalKills}`);
    console.log(`Player ${game.players}`);
    console.log(`Kills ${game.kills}`);

    for (const [player, kills] of game.kills){
        console.log(`   ${player}: ${kills}`)
    }

    console.log('----------------------')
}