import type { Stats } from "./interfaces";

export class Bakery {
    level: number;
    mills: number;
    gold: number;
    flour: number;
    baguettes: number;

    constructor({ level, mills, gold, flour, baguettes }: {
        level: number,
        mills: number,
        gold: number,
        flour: number,
        baguettes: number,
    }) {
        this.level = level;
        this.mills = mills;
        this.gold = gold;
        this.flour = flour;
        this.baguettes = baguettes;
    }

    maintenace(stats: Stats) {
        this.pay(0.05 * this.level * this.mills, stats);
    }

    produceFlour(stats: Stats) {
        const newFlour = this.mills;
        this.flour += newFlour;
        stats.flourProduced += newFlour;
    }

    produceBaguettes(stats: Stats) {
        const flourCost = this.level + 1;
        if (this.flour >= flourCost) this.bake(flourCost, stats);
        else this.bake(this.flour, stats)
    }

    bake(cost: number, stats: Stats) {
        const bakedBaguettes = cost - 1;
        this.baguettes += bakedBaguettes;
        this.flour -= cost;
        stats.baguettesProduced += bakedBaguettes;
    }

    levelUp(cost: number, stats: Stats) {
        if (this.gold >= cost) {
            this.pay(cost, stats);
            this.level++;
        }
    }

    purchaseMill(cost: number, stats: Stats) {
        if (this.gold >= cost) {
            this.pay(cost, stats);
            this.mills++;
        }
    }

    pay(amount: number, stats: Stats) {
        this.gold -= amount;
        stats.goldSpent += amount;
        this.gold = +this.gold.toFixed(2);
        stats.goldSpent = +stats.goldSpent.toFixed(2);
    }
}