// Dina egna tester för de moduler du skapar. Den här filen får du ändra.
// Skriv minst ett test per modul du skapar. Exempel (ta bort // när modulen finns):
//
import { test, assertEqual, visaResultat } from "./testlib.ts";
import type { KassaRad } from "./typer.ts";
import { avrundaBelopp, formateraBelopp } from "./avrunda.ts";
import { nollstallKvittonummer, skapaKvitto } from "./kvitto.ts";
// test("avrunda: två decimaler", () => assertEqual(avrunda(3.4286), 3.43));

import { sokRatter } from "./sok.ts";
import { beraknaMoms } from "./moms.ts";
import { beraknaOrder } from "./order.ts";
import { beraknaMangdrabatt, beraknaRabatt } from "./rabatt";

// Testdata
const bulle: KassaRad = { namn: "Kardemummabulle", pris: 35, antal: 2, kategori: "bakverk" };

const ratter = [
    { namn: "Morotskaka", kategori: "Bakverk" },
    { namn: "Kanelbulle", kategori: "Bakverk" },
    { namn: "Kaffe", kategori: "Dryck" },
];
// --- sok.ts ---
// Test 1: Sökning efter namn
test("sok: hittar rätt med sökterm", () => {
    const resultat = sokRatter(ratter, "kanel");

    assertEqual(resultat.length, 1);
    assertEqual(resultat[0].namn, "Kanelbulle");
});

// Test 2: Filtrering efter kategori
test("sok: filtrera efter kategori", () => {
    const resultat = sokRatter(ratter, "", "Bakverk");

    assertEqual(resultat.length, 2);
});

// --- avrunda.ts ---
test("avrunda: två decimaler", () => assertEqual(avrundaBelopp(3.4286), 3.43));
test("avrunda: formatera med kommatecken", () => assertEqual(formateraBelopp(3.4286), "3,43"));

// --- kvitto.ts ---
test("kvitto: nollställ kvittonummer", () => {
    nollstallKvittonummer();
    for (let i = 0; i < 13; i++) skapaKvitto([bulle], "");
    const kvitto = skapaKvitto([bulle], "");
    assertEqual(kvitto.includes("Kvitto nr 014"), true);
    nollstallKvittonummer();
    assertEqual(skapaKvitto([bulle], "").includes("Kvitto nr 001"), true);
});

// --- moms.ts ---
test("moms: räkna ut rätt moms för presenter", () => {
    assertEqual(beraknaMoms(100, "present"), 100 * (0.25 / (1.25)));
});

// --- order.ts ---
test("order: ogiltig rabattkod ger ingen rabatt", () => {
    const order = beraknaOrder([bulle], "sdklfjklgklsjgj");
    assertEqual(order.rabatt, 0);
})

// --- rabatt.ts ---
test("rabatt: mängdrabatten räknas inte om minimum antal inte uppnås", () => {
    assertEqual(beraknaMangdrabatt(100, 9), 0);
})
test("rabatt: ingen rabatt utan giltig kod", () => {
    assertEqual(beraknaRabatt(100, ""), 0);
})

// visaResultat();