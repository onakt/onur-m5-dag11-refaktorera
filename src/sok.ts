import type { Sokbar } from "./typer";

export function sokRatter<T extends Sokbar>(ratter: T[], sokterm: string, kategoriFilter?: string | null): T[] {
    const filtreradeRatter: T[] = [];
    const normaliseradSokterm = sokterm.trim().toLowerCase();
    for (let index = 0; index < ratter.length; index++) {
        let matcharFilter = true;
        if (normaliseradSokterm !== "") {
            // Ändrade från indexOf() === -1 till includes för ökad läsbarhet
            if (!ratter[index].namn.toLowerCase().includes(normaliseradSokterm)) {
                matcharFilter = false;
            }
        }
        if (kategoriFilter != null && kategoriFilter !== "alla") {
            if (ratter[index].kategori !== kategoriFilter) {
                matcharFilter = false;
            }
        }
        if (matcharFilter) {
            filtreradeRatter.push(ratter[index]);
        }
    }
    for (let forstaIndex = 0; forstaIndex < filtreradeRatter.length; forstaIndex++) {
        for (let andraIndex = forstaIndex + 1; andraIndex < filtreradeRatter.length; andraIndex++) {
            if (filtreradeRatter[forstaIndex].namn.localeCompare(filtreradeRatter[andraIndex].namn, "sv") > 0) {
                const tillfalligRatt = filtreradeRatter[forstaIndex];
                filtreradeRatter[forstaIndex] = filtreradeRatter[andraIndex];
                filtreradeRatter[andraIndex] = tillfalligRatt;
            }
        }
    }
    return filtreradeRatter;
}
