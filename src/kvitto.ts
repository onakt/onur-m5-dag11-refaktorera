import { beraknaOrder } from "./order";
import type { KassaRad } from "./typer";

let kvittoNummer = 0;

export function nollstallKvittonummer(): void {
    kvittoNummer = 0;
}

export function skapaKvitto(orderRad: KassaRad[], rabattKod: string): string {
  kvittoNummer = kvittoNummer + 1;
  const order = beraknaOrder(orderRad, rabattKod);
  let s = "KAFÉ KARDEMUMMA\n";
  s = s + "Kvitto nr " + (kvittoNummer < 10 ? "00" + kvittoNummer : kvittoNummer < 100 ? "0" + kvittoNummer : kvittoNummer) + "\n";
  s = s + "----------------\n";
  for (let i = 0; i < order.rader.length; i++) {
    const a = order.rader[i].summa.toFixed(2).replace(".", ",");
    s = s + order.rader[i].namn + ": " + a + " kr\n";
  }
  s = s + "----------------\n";
  s = s + "Delsumma: " + order.delsumma.toFixed(2).replace(".", ",") + " kr\n";
  if (order.rabatt > 0) {
    s = s + "Rabatt: -" + order.rabatt.toFixed(2).replace(".", ",") + " kr\n";
  }
  s = s + "Varav moms: " + order.moms.toFixed(2).replace(".", ",") + " kr\n";
  s = s + "Att betala: " + order.total.toFixed(2).replace(".", ",") + " kr";
  return s;
}