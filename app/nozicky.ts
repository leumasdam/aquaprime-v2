/**
 * Nastaviteľné nožičky sú od 1. 10. 2026 voliteľný doplnok skrinky —
 * zákazník si na detaile vyberie, či ich chce.
 *
 * Ceny dodal klient 7. 12. 2026 a 24. 12. 2026 potvrdil, ako sa skladajú:
 * nožička a závitová koncovka tvoria spolu jednu kompletnú nohu. Koncovka
 * sa zasunie do joklu rámu a nožička sa do nej zaskrutkuje. Ceny sú za kus
 * a konečné (predávajúci nie je platiteľ DPH).
 *
 * Detail, košík aj platba berú príplatok z nozickyZostava(), takže sa
 * každá zmena prejaví všade naraz.
 */

/** nožička Ø50 × 90 mm, závit M10, nosnosť 470 kg — cena za kus */
export const NOZICKA_CENA = 9.9;

/** závitová koncovka podľa joklu rámu (strana v mm): cena za kus a nosnosť v kg */
export const KONCOVKY = {
  30: { cena: 7.4, nosnost: 500 },
  40: { cena: 8.9, nosnost: 800 },
} as const;

export type ProfilRamu = keyof typeof KONCOVKY;

export type NozickyZostava = {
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
 * Z čoho sa skladajú nohy danej skrinky a koľko stoja.
 *
 * Klient zatiaľ nepovedal, ktoré skrinky majú rám z joklu 40 × 40 a či
 * dlhé skrinky stoja na viac ako štyroch nohách. Kým to nepovie, počíta sa
 * pri každej skrinke jokel 30 × 30 a štyri nohy. Keď to povie, pravidlo
 * (podľa rozmerov skrinky) patrí sem, nikam inam.
 */
export function nozickyZostava(skrinka: { w: number; d: number; h: number }): NozickyZostava {
  void skrinka; // rozmery zatiaľ nerozhodujú, pozri komentár vyššie
  const profil: ProfilRamu = 30;
  const pocet = 4;
  const k = KONCOVKY[profil];
  // v centoch, aby súčet nezaokrúhľoval ako 17,300000000000004
  const nohaCenty = Math.round(NOZICKA_CENA * 100) + Math.round(k.cena * 100);
  return {
    profil,
    pocet,
    nozicka: NOZICKA_CENA,
    koncovka: k.cena,
    nosnostKoncovky: k.nosnost,
    noha: nohaCenty / 100,
    spolu: (nohaCenty * pocet) / 100,
  };
}

/** udalosť, ktorou volba nožičiek na detaile oznamuje zmenu tlačidlu do košíka */
export const UDALOST_NOZICKY = "aq:nozicky";
