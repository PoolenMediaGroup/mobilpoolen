import type { Abonnemang } from "./typer";
import { PRIVATA, operator } from "./data";
import { arVillkorat, snittForstaAret, totalKostnad } from "./berakna";

/**
 * Slutdatum som operatören själv anger. Bara kampanjer där datumet står på
 * operatörens sida, kontrollerat 30 december 2026. Efter datumet visas
 * kampanjen som "kontrollera hos operatören" tills datan är uppdaterad.
 */
export const KAMPANJ_SLUT: Record<string, { datum: string; text: string }> = {
  comviq: {
    datum: "2027-01-18",
    text: "Comviqs kampanj med 50 % rabatt (i 6 månader utan bindningstid, i 12 månader med 12 månaders bindningstid och då även dubbel surf för alltid) gäller till och med 18 januari 2027.",
  },
  fello: {
    datum: "2027-01-03",
    text: "Fellos mellandagsrea med 20 kr/mån i 4 månader och 100 GB extra surf i 12 månader gäller till och med 3 januari 2027.",
  },
};

export type Kampanj = {
  a: Abonnemang;
  kampanjpris: number;
  manader: number;
  hojning: number;
  rabatt: number;
  snitt: number;
  total24: number;
};

function tillKampanj(a: Abonnemang): Kampanj | null {
  if (a.kampanjpris == null || !a.kampanjManader || a.kampanjpris >= a.pris) return null;
  return {
    a,
    kampanjpris: a.kampanjpris,
    manader: a.kampanjManader,
    hojning: a.pris - a.kampanjpris,
    rabatt: (a.pris - a.kampanjpris) * a.kampanjManader,
    snitt: snittForstaAret(a),
    total24: totalKostnad(a, 24),
  };
}

/** Alla privata kampanjer, billigast snittpris första året först. */
export const KAMPANJER: Kampanj[] = PRIVATA.map(tillKampanj)
  .filter((k): k is Kampanj => k != null)
  .sort((x, y) => x.snitt - y.snitt);

export const OPPNA_KAMPANJER = KAMPANJER.filter((k) => !arVillkorat(k.a));
export const VILLKORADE_KAMPANJER = KAMPANJER.filter((k) => arVillkorat(k.a));

export function opNamn(a: Abonnemang): string {
  return operator(a.operator)?.namn ?? a.operator;
}
