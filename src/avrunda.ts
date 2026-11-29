// Avrundar ett belopp till två decimaler
export function avrundaBelopp(belopp: number): number {
    return Math.round(belopp * 100) / 100;
}

// Formatera ett belopp med två decimaler och kommatecken
export function formateraBelopp(belopp: number): string {
    return belopp.toFixed(2).replace(".", ",");
}