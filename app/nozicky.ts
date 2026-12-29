/**
 * Nastaviteľné nožičky sú od 1. 10. 2026 voliteľný doplnok skrinky —
 * zákazník si na detaile vyberie, či ich chce.
 *
 * Ceny dodal klient 7. 12. 2026 a 24. 12. 2026 potvrdil, ako sa skladajú:
 * nožička a závitová koncovka tvoria spolu jednu kompletnú nohu. Koncovka
 * sa zasunie do joklu rámu a nožička sa do nej zaskrutkuje. Ceny sú za kus
 * a konečné (predávajúci nie je platiteľ DPH).
 *
 * 28. 12. 2026 klient doplnil počet nôh podľa šírky skrinky a chce mať na
 * výber aj druhú nožičku (Ø60 × 110, 400 kg). 29. 12. 2026 k nej poslal
 * cenu a povedal, že rám z joklu 40 × 40 majú skrinky od šírky 150 cm.
 *
 * Detail, košík aj platba berú príplatok z nozickyZostava(), takže sa
 * každá zmena prejaví všade naraz.
 */

export type TypNozicky = "50x90" | "60x110";

type Nozicka = {
  /** priemer tanierika a výška v mm */
  priemer: number;
  vyska: number;
  /** nosnosť jednej nožičky v kg */
  nosnost: number;
  /** cena za kus; null = nožička sa neponúka */
  cena: number | null;
  foto: string;
};

export const NOZICKY: Record<TypNozicky, Nozicka> = {
  "50x90": { priemer: 50, vyska: 90, nosnost: 470, cena: 9.9, foto: "/nozicky/nozicka.webp" },
  "60x110": { priemer: 60, vyska: 110, nosnost: 400, cena: 5.8, foto: "/nozicky/nozicka-60.webp" },
};

/** nožička, ktorú dostane zákazník, keď si nevyberie inú */
export const NOZICKA_PREDVOLENA: TypNozicky = "50x90";

export const jeTypNozicky = (v: unknown): v is TypNozicky =>
  typeof v === "string" && Object.prototype.hasOwnProperty.call(NOZICKY, v);

/** nožičky, ktoré sa dajú objednať (majú cenu) */
export const nozickyVPonuke = (): TypNozicky[] =>
  (Object.keys(NOZICKY) as TypNozicky[]).filter((t) => NOZICKY[t].cena !== null);

/** „Ø50 × 90 mm" s nedeliteľnými medzerami, nech sa rozmer nezalomí */
export const rozmerNozicky = (typ: TypNozicky) =>
  `Ø${NOZICKY[typ].priemer}\u00a0×\u00a0${NOZICKY[typ].vyska}\u00a0mm`;

/** závitová koncovka podľa joklu rámu (strana v mm): cena za kus a nosnosť v kg */
export const KONCOVKY = {
  30: { cena: 7.4, nosnost: 500 },
  40: { cena: 8.9, nosnost: 800 },
} as const;

export type ProfilRamu = keyof typeof KONCOVKY;

/**
 * Jokel rámu podľa šírky skrinky (klient, 29. 12. 2026): od 150 cm hore
 * je rám zo 40 × 40, užšie skrinky z 30 × 30.
 */
export const profilRamu = (sirka: number): ProfilRamu => (sirka >= 150 ? 40 : 30);

/**
 * Počet nôh podľa šírky skrinky (klient, 26. 12. 2026): 60 až 100 cm
 * štyri, 120 cm šesť, 150 až 180 cm osem, 200 cm desať. Šírky medzi tým
 * (rozmery na mieru) berú počet najbližšej nižšej hranice.
 */
export function pocetNoh(sirka: number): number {
  if (sirka >= 200) return 10;
  if (sirka >= 150) return 8;
  if (sirka > 100) return 6;
  return 4;
}

export type NozickyZostava = {
  /** ktorá nožička */
  typ: TypNozicky;
  /** strana joklu rámu v mm — podľa nej sa vyberá koncovka */
  profil: ProfilRamu;
  /** koľko kompletných nôh skrinka má */
  pocet: number;
  /** cena jednej nožičky */
  nozicka: number;
  /** cena jednej koncovky */
  koncovka: number;
  /** nosnosť jednej koncovky v kg */
  nosnostKoncovky: number;
  /** cena jednej kompletnej nohy (nožička + koncovka) */
  noha: number;
  /** príplatok za celú skrinku */
  spolu: number;
};

/**
 * Z čoho sa skladajú nohy danej skrinky a koľko stoja. Koncovka sa berie
 * podľa joklu rámu (profilRamu). Nožička bez ceny sa nahradí predvolenou.
 */
export function nozickyZostava(
  skrinka: { w: number; d: number; h: number },
  typ: TypNozicky = NOZICKA_PREDVOLENA,
): NozickyZostava {
  const pouzita = NOZICKY[typ]?.cena != null ? typ : NOZICKA_PREDVOLENA;
  const cenaNozicky = NOZICKY[pouzita].cena ?? 0;
  const profil = profilRamu(skrinka.w);
  const pocet = pocetNoh(skrinka.w);
  const k = KONCOVKY[profil];
  // v centoch, aby súčet nezaokrúhľoval ako 17,300000000000004
  const nohaCenty = Math.round(cenaNozicky * 100) + Math.round(k.cena * 100);
  return {
    typ: pouzita,
    profil,
    pocet,
    nozicka: cenaNozicky,
    koncovka: k.cena,
    nosnostKoncovky: k.nosnost,
    noha: nohaCenty / 100,
    spolu: (nohaCenty * pocet) / 100,
  };
}

/** udalosť, ktorou volba nožičiek na detaile oznamuje zmenu tlačidlu do košíka */
export const UDALOST_NOZICKY = "aq:nozicky";
