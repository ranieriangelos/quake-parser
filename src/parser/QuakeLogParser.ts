import {Game} from'../models/Game';

export class QuakeLogParser {
    private games : Game[] = [];
    private currentGame: Game | null = null;

    parse(log: string): Game[]{
        this.games = [];
        this.currentGame = null;

        const lines = log.split(/\r?\n/);
        for (const line of lines){
            this.processLine(line);
        }

        return this.games;
    }

    private processLine(line: string): void{
        if (line.includes('InitGame')){
            this.startGame();
            return;
        }

        if(line.includes('ShutdownGame:')){
            this.finishGame();
            return;
        }
        if (line.includes('Kill:')){
            this.processKill(line);
        }
    }

    private startGame(): void {
        const gameId = this.games.length + 1;

        this.currentGame = new Game(gameId);
    }

    private finishGame(): void{
        if (!this.currentGame){
            return;
        }

        this.games.push(this.currentGame);
        this.currentGame = null;
    }

    private processKill(line:string): void{
        if(!this.currentGame){
            return;
        }

        const killData = this.extractKillData(line);
        
        if (!killData){
            return;
        }

        const {killer, victim} = killData;

        if (killer === '<world>'){
            this.currentGame.registerWorldKill(victim);
            return;
        }

        this.currentGame.registerKill(killer);
        this.currentGame.addPlayer(victim);    
    }

    private extractKillData(
        line: string
    ) : {killer: string, victim: string} | null {
        const match = line.match(
            /Kill:\s+\d+\s+\d+\s+\d+:\s+(.+?)\s+killed\s+(.+?)\s+by\s+.+/
        );

        if (!match){
            return null;
        }

        const killer = match[1]?.trim();
        const victim = match[2]?.trim();

        if (!killer || !victim){
            return null;
        }

        return{
            killer,
            victim
        }
    }
}