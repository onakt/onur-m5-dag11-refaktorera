// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { KassaRad, Order, Sokbar } from "./typer";
import { beraknaMoms } from "./moms";
import { beraknaMangdrabatt, beraknaRabatt } from "./rabatt";

let kvittoNummer = 0;

export function nollstallKvittonummer(): void {
  kvittoNummer = 0;
}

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
    /* if (currentOrderRad.antal >= MÄNGDRABATT.minAntal) {
      radSumma -= radSumma * MÄNGDRABATT.procent;
    } */
    delsumma += radSumma;
    totalMoms += beraknaMoms(radSumma, currentOrderRad.kategori);
    // Behandla kategori som nyckelvärde för typen av objektet MOMS_PER_KATEGORI
    // Okänd kategori använder STANDARD_MOMS genom nullish coalescing (??)
    /* const momsSats = MOMS_PER_KATERGORI[currentOrderRad.kategori as keyof typeof MOMS_PER_KATERGORI] ?? STANDARD_MOMS;
    totalMoms += radSumma * momsSats / (momsSats + 1); */
    /* if (currentOrderRad.kategori === "present") {
      totalMoms += radSumma * MOMS_PER_KATERGORI[currentOrderRad.kategori] / 1.25;
    } else {
      if (currentOrderRad.kategori === "bakverk") {
        totalMoms += radSumma * MOMS_PER_KATERGORI[currentOrderRad.kategori] / 1.12;
      } else {
        if (currentOrderRad.kategori === "lunch") {
          totalMoms += radSumma * MOMS_PER_KATERGORI[currentOrderRad.kategori] / 1.12;
        } else {
          if (currentOrderRad.kategori === "dryck") {
            totalMoms += radSumma * MOMS_PER_KATERGORI[currentOrderRad.kategori] / 1.12;
          } else {
            totalMoms += radSumma * STANDARD_MOMS / 1.25;
          }
        }
      }
    } */
    orderRader.push({ namn: currentOrderRad.namn, summa: Math.round(radSumma * 100) / 100 });
  }
  const rabattBelopp = beraknaRabatt(delsumma, rabattKod);
  /* if (rabattKod === "STUDENT") {
    rabattBelopp = delsumma * RABATTKODER[rabattKod].procent;
  } else if (rabattKod === "VÄNNER") {
    if (delsumma >= RABATTKODER[rabattKod].minBelopp) {
      rabattBelopp = delsumma * RABATTKODER[rabattKod].procent;
    } else {
      rabattBelopp = 0;
    }
  } else {
    rabattBelopp = 0;
  } */
  let ratt = totalMoms - totalMoms * (rabattBelopp / delsumma);
  if (delsumma === 0) {
    ratt = 0;
  }
  const t = delsumma - rabattBelopp;
  return {
    delsumma: Math.round(delsumma * 100) / 100,
    rabatt: Math.round(rabattBelopp * 100) / 100,
    moms: Math.round(ratt * 100) / 100,
    total: Math.round(t * 100) / 100,
    rader: orderRader,
  };
}

export function skapaKvitto(r: KassaRad[], k: string): string {
  kvittoNummer = kvittoNummer + 1;
  const o = beraknaOrder(r, k);
  let s = "KAFÉ KARDEMUMMA\n";
  s = s + "Kvitto nr " + (kvittoNummer < 10 ? "00" + kvittoNummer : kvittoNummer < 100 ? "0" + kvittoNummer : kvittoNummer) + "\n";
  s = s + "----------------\n";
  for (let i = 0; i < o.rader.length; i++) {
    const a = o.rader[i].summa.toFixed(2).replace(".", ",");
    s = s + o.rader[i].namn + ": " + a + " kr\n";
  }
  s = s + "----------------\n";
  s = s + "Delsumma: " + o.delsumma.toFixed(2).replace(".", ",") + " kr\n";
  if (o.rabatt > 0) {
    s = s + "Rabatt: -" + o.rabatt.toFixed(2).replace(".", ",") + " kr\n";
  }
  s = s + "Varav moms: " + o.moms.toFixed(2).replace(".", ",") + " kr\n";
  s = s + "Att betala: " + o.total.toFixed(2).replace(".", ",") + " kr";
  return s;
}

export function sokRatter<T extends Sokbar>(m: T[], q: string, f?: string | null): T[] {
  const res: T[] = [];
  const qq = q.trim().toLowerCase();
  for (let i = 0; i < m.length; i++) {
    let ok = true;
    if (qq !== "") {
      if (m[i].namn.toLowerCase().indexOf(qq) === -1) {
        ok = false;
      }
    }
    if (f != null && f !== "alla") {
      if (m[i].kategori !== f) {
        ok = false;
      }
    }
    if (ok) {
      res.push(m[i]);
    }
  }
  for (let a = 0; a < res.length; a++) {
    for (let b = a + 1; b < res.length; b++) {
      if (res[a].namn.localeCompare(res[b].namn, "sv") > 0) {
        let tmp = res[a];
        res[a] = res[b];
        res[b] = tmp;
      }
    }
  }
  return res;
}
