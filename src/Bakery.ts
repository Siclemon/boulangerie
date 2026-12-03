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

    hello() {
        alert('cc')
    }
}