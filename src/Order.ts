import { randomInt } from "./utils";

export class Order {
    static counter: number = 1;
    id: number;
    baguetteAmount: number;
    pricePerBaguette: number;
    totalCost: number;
    time: number;
    progress: number;

    constructor(level: number) {
        this.id = Order.counter++;
        this.baguetteAmount = randomInt(5, 30 * level);
        this.pricePerBaguette = randomInt(5, 30 * level) / 100;
        this.totalCost = this.baguetteAmount * this.pricePerBaguette;
        this.time = randomInt(10, 60);
        this.progress = 0;
    }

}