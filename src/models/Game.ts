export class Game {
    public readonly id: number;
    public totalKills: number;
    public players: Set<string>;
    public kills: Map<string, number>;

    constructor(id: number){
        this.id = id;
        this.totalKills = 0;
        this.players = new Set<string>();
        this.kills = new Map <string, number>();
    }

    addPlayer(name: string): void{
        this.players.add(name);

        if(!this.kills.has(name)){
            this.kills.set(name, 0)
        }
    }

    registerKill(killer: string): void{
        this.totalKills++;

        if(killer === '<world>'){
            return;
        }

        this.addPlayer(killer);
        const currentKills = this.kills.get(killer) ?? 0;
        this.kills.set(killer, currentKills + 1);
    }

    registerWorldKill (victim: string): void{
        this.totalKills++;

        this.addPlayer(victim)

        const currentKills = this.kills.get(victim) ?? 0;
        this.kills.set(victim, currentKills - 1);
    }
}