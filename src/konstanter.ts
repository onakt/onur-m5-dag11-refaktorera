// Innehåller momssatser, rabattkoder och mängdrabatten

export const STANDARD_MOMS = 0.25;
export const MOMS_PER_KATERGORI = {
    bakverk: 0.12, lunch: 0.12, dryck: 0.12, present: 0.25,
};
export const RABATTKODER = {
    STUDENT: { procent: 0.1, minBelopp: 0 },
    VÄNNER: { procent: 0.15, minBelopp: 100 },
};
export const MÄNGDRABATT = { procent: 0.05, minAntal: 10 };