// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { Sokbar } from "./typer";
export { skapaKvitto, nollstallKvittonummer } from "./kvitto";
export { beraknaOrder } from "./order";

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
