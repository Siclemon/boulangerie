export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export function round(number: number, precision: number = 2): number {
    return +number.toFixed(precision);
}