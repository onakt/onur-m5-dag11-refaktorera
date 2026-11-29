import { beraknaMangdrabatt, beraknaRabatt } from "./rabatt";
import { beraknaMoms } from "./moms";
import { avrundaBelopp } from "./avrunda";
import type { KassaRad, Order } from "./typer";

export function beraknaOrder(orderRad: KassaRad[], rabattKod: string): Order {
    let delsumma = 0;
    let totalMoms = 0;
    // let rabattBelopp = 0;
    let orderRader: { namn: string; summa: number }[] = [];
    for (let i = 0; i < orderRad.length; i++) {
        let currentOrderRad = orderRad[i];
        let radSumma = currentOrderRad.pris * currentOrderRad.antal;
        // Dra bort mängdrabatt
        radSumma -= beraknaMangdrabatt(radSumma, currentOrderRad.antal);

        delsumma += radSumma;
        totalMoms += beraknaMoms(radSumma, currentOrderRad.kategori);

        orderRader.push({ namn: currentOrderRad.namn, summa: Math.round(radSumma * 100) / 100 });
    }
    const rabattBelopp = beraknaRabatt(delsumma, rabattKod);
    let ratt = totalMoms - totalMoms * (rabattBelopp / delsumma);
    if (delsumma === 0) {
        ratt = 0;
    }
    const totalEfterRabatt = delsumma - rabattBelopp;
    return {
        delsumma: avrundaBelopp(delsumma),
        rabatt: avrundaBelopp(rabattBelopp),
        moms: avrundaBelopp(ratt),
        total: avrundaBelopp(totalEfterRabatt),
        rader: orderRader,
    };
}