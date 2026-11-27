import { RABATTKODER, MÄNGDRABATT } from "./konstanter";

export function beraknaMangdrabatt(radSumma: number, antal: number): number {
    if (antal >= MÄNGDRABATT.minAntal) {
        return radSumma * MÄNGDRABATT.procent;
    }
    return 0;
}

export function beraknaRabatt(delsumma: number, rabattKod: string): number {
    let rabattBelopp = 0;
    if (rabattKod === "STUDENT") {
        rabattBelopp = delsumma * RABATTKODER[rabattKod].procent;
    } else if (rabattKod === "VÄNNER") {
        if (delsumma >= RABATTKODER[rabattKod].minBelopp) {
            rabattBelopp = delsumma * RABATTKODER[rabattKod].procent;
        } else {
            rabattBelopp = 0;
        }
    } else {
        rabattBelopp = 0;
    }
    return rabattBelopp;
}
