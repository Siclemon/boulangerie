import type { Stats } from "./interfaces";
import { round } from "./utils";

export class Bakery {
    level: number;
    mills: number;
    gold: number;
    flour: number;
    baguettes: number;
    stats: Stats;

    constructor({ level, mills, gold, flour, baguettes, stats }: {
        level: number,
        mills: number,
        gold: number,
        flour: number,
        baguettes: number,
        stats: Stats,
    }) {
        this.level = level;
        this.mills = mills;
        this.gold = gold;
        this.flour = flour;
        this.baguettes = baguettes;
        this.stats = stats;
    }

    static fromJSON(json: string): Bakery {
        // return Object.assign(new Bakery(), JSON.parse(json))
        // return new Bakery({...JSON.parse(json)}, )
        return new Bakery(JSON.parse(json))
    }

    maintenance() {
        this.pay(0.05 * this.level * this.mills);
    }

    produceFlour() {
        const newFlour = this.mills;
        this.flour += newFlour;
        this.stats.flourProduced += newFlour;
    }

    produceBaguettes() {
        const flourCost = this.level + 1;
        if (this.flour >= flourCost) this.bake(flourCost);
        else if (this.flour > 1) this.bake(this.flour)
    }

    bake(cost: number) {
        const bakedBaguettes = cost - 1;
        this.baguettes += bakedBaguettes;
        this.flour -= cost;
        this.stats.baguettesProduced += bakedBaguettes;
    }

    levelUp(cost: number) {
        if (this.pay(cost)) {
            this.level++;
        }
    }

    purchaseMill(cost: number) {
        if (this.pay(cost)) {
            this.mills++;
        }
    }

    pay(amount: number): boolean {
        if (this.gold - amount < 0) return false;
        this.gold = round(this.gold - amount);
        this.stats.goldSpent = round(this.stats.goldSpent + amount);
        return true;
    }

    getPaid(amount: number) {
        this.gold = round(this.gold + amount);
        this.stats.goldEarned = round(this.stats.goldEarned + amount);
    }
}