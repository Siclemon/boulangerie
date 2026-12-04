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

    static reBuildOrder(order: Order): Order {
        const newOrder = new Order(0);
        newOrder.id = order.id;
        newOrder.baguetteAmount = order.baguetteAmount;
        newOrder.pricePerBaguette = order.pricePerBaguette;
        newOrder.totalCost = order.totalCost;
        newOrder.timeLeft = order.timeLeft;
        newOrder.progress = order.progress;
        newOrder.state = order.state;
        return newOrder;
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

    deliver() {
        this.state = 'delivered';
    }

}