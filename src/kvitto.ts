import { beraknaOrder } from "./order";
import { formateraBelopp } from "./avrunda";
import type { KassaRad } from "./typer";

let kvittoNummer = 0;

export function nollstallKvittonummer(): void {
    kvittoNummer = 0;
}

export function skapaKvitto(orderRad: KassaRad[], rabattKod: string): string {
  kvittoNummer = kvittoNummer + 1;
  const order = beraknaOrder(orderRad, rabattKod);
  // Lättare att läsa än den långa ternary-operatorn
  const formateratKvittoNummer = String(kvittoNummer).padStart(3, "0");
  
  let kvittoText = "KAFÉ KARDEMUMMA\n";
  kvittoText +=  `Kvitto nr ${formateratKvittoNummer}\n`;
  kvittoText += `----------------\n`;
  for (let i = 0; i < order.rader.length; i++) {
    const belopp = formateraBelopp(order.rader[i].summa);
    kvittoText += `${order.rader[i].namn}: ${belopp} kr\n`;
  }
  kvittoText += `----------------\n`;
  kvittoText += `Delsumma: ${formateraBelopp(order.delsumma)} kr\n`;
  if (order.rabatt > 0) {
    kvittoText += `Rabatt: -${formateraBelopp(order.rabatt)} kr\n`;
  }
  kvittoText += `Varav moms: ${formateraBelopp(order.moms)} kr\n`;
  kvittoText += `Att betala: ${formateraBelopp(order.total)} kr`;
  return kvittoText;
}