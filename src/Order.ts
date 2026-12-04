import { randomInt, round } from "./utils";

export class Order {
    static counter: number = 1;
    id: number;
    baguetteAmount: number;
    pricePerBaguette: number;
    totalCost: number;
    timeLeft: number;
    progress: number;
    state: 'pending' | 'accepted' | 'declined' | 'expired' | 'delivered';

    constructor(level: number) {
        this.id = Order.counter++;
        this.baguetteAmount = randomInt(5, 30 * level);
        this.pricePerBaguette = randomInt(level, 30 * level) / 100;
        this.totalCost = round(this.baguetteAmount * this.pricePerBaguette);
        this.timeLeft = randomInt(10, 60);
        this.progress = 0;
        this.state = 'pending';
    }

    tick() {
        if (!['pending', 'accepted'].includes(this.state)) return;
        this.timeLeft--;
        if (this.timeLeft <= 0) this.expire();
    }

    accept() {
        this.timeLeft = 90;
        this.state = 'accepted';
    }

    decline() {
        this.state = 'declined';
    }

    expire() {
        this.state = 'expired';
    }

    baGet(amount: number = 1) {
        this.progress += amount;
        if (this.progress >= this.baguetteAmount) this.deliver();
    }

    deliver() {
        this.state = 'delivered';
    }

}