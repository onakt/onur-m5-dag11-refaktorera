import { STANDARD_MOMS, MOMS_PER_KATERGORI } from "./konstanter";
import type { KassaRad } from "./typer";

export function beraknaMoms(radSumma: number, kategori: KassaRad["kategori"]): number {
    const momsSats = MOMS_PER_KATERGORI[kategori as keyof typeof MOMS_PER_KATERGORI] ?? STANDARD_MOMS;
    return radSumma * momsSats / (momsSats + 1);
};