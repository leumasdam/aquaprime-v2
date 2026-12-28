import { cenaLedEur, najdiProdukt, type Product } from "../../../products";
import type { Aquarium } from "../../../aquariums";
import { jeTypNozicky, NOZICKA_PREDVOLENA, nozickyVPonuke, nozickyZostava } from "../../../nozicky";

/**
 * Prepočet objednávky z katalógu na serveri.
 *
 * Košík posiela aj ceny, ale pri platbe sa na ne spoľahnúť nedá — kto si
 * upraví požiadavku, zaplatí za skrinku euro. Berieme preto len slug
 * a počet kusov; cenu si dohľadáme sami. Musí to sedieť s tým, ako ju
 * ráta košík (skrinky/NakupnyPanel.tsx, akvaria/[slug]/page.tsx), inak by zákazník
 * videl inú sumu, než akú by zaplatil.
 *
 * Katalóg skriniek dostáva volajúci. Ceny sa menia v administrácii, takže
 * platba musí počítať s tou istou verziou, akú zákazník videl na webe —
 * nie s cenami zapečenými do kódu pri builde.
 */

export type PolozkaVstup = {
  slug?: unknown;
  druh?: unknown;
  ks?: unknown;
  /** skrinka s nožičkami — pripočíta sa príplatok z nozickyZostava() */
  nozicky?: unknown;
  /** ktorá nožička („50x90" / „60x110"); bez údaja predvolená */
  nozickyTyp?: unknown;
  /** skrinka s LED podsvietením („zlta" / „studena") — platí sa cena LED verzie */
  led?: unknown;
};

/** doprava naším prepravcom; od 28. 12. 2026 už nad 500 € nie je zdarma */
export const KURIER = 39;

/**
 * Spôsob doručenia. Pri TOPTRANS je cena individuálna — dohodne sa so
 * zákazníkom telefonicky, v sume objednávky ani v zálohe preto nie je.
 */
export type Dorucenie = "kurier" | "toptrans" | "odber";

/** spôsob doručenia z tela požiadavky; staršie košíky posielali len `odber` */
export function dorucenieZ(sposob: unknown, odber?: unknown): Dorucenie {
  if (odber === true || sposob === "odber") return "odber";
  return sposob === "toptrans" ? "toptrans" : "kurier";
}
export const ZALOHA_PODIEL = 0.3;

/** položka s cenou z katalógu — ide do e-mailu, nikdy nie cena od klienta */
export type PolozkaPrepoctu = {
  slug: string;
  druh: "skrinka" | "akvarium";
  ks: number;
  /** cena za kus vrátane prípadných nožičiek */
  cena: number;
  nozicky: boolean;
  led: boolean;
};

export type Prepocet =
  | {
      ok: true;
      suma: number;
      doprava: number;
      /** TOPTRANS — cena dopravy sa ešte len dohodne, v `spolu` nie je */
      dopravaDohodou: boolean;
      dorucenie: Dorucenie;
      spolu: number;
      zaloha: number;
      doplatok: number;
      polozky: PolozkaPrepoctu[];
    }
  | { ok: false; dovod: string };

/** viac položiek než toto v jednej objednávke nedáva zmysel — bráni to aj nafúknutým telám */
export const MAX_POLOZIEK = 30;

export function prepocitaj(
  katalog: Product[],
  akvaria: Aquarium[],
  polozky: PolozkaVstup[],
  dorucenie: Dorucenie,
): Prepocet {
  if (!Array.isArray(polozky) || !polozky.length) return { ok: false, dovod: "prazdny_kosik" };
  if (polozky.length > MAX_POLOZIEK) return { ok: false, dovod: "prilis_vela_poloziek" };

  let suma = 0;
  const overene: PolozkaPrepoctu[] = [];
  for (const p of polozky) {
    const slug = String(p.slug ?? "");
    const ks = Math.floor(Number(p.ks));
    if (!slug || !Number.isFinite(ks) || ks < 1 || ks > 50) {
      return { ok: false, dovod: `zla_polozka:${slug || "?"}` };
    }

    let cena: number | null = null;
    // „modra" posielajú už len košíky spred 28. 12. 2026; cena LED verzie je rovnaká
    const led = p.led === "zlta" || p.led === "studena" || p.led === "modra";
    if (p.druh === "skrinka") {
      const s = najdiProdukt(katalog, slug);
      // rovnaký prepis ako na detaile (NakupnyPanel) — „335 €" → 335
      if (s) cena = Number(s.price.replace(/[^\d]/g, "")) || null;
      // LED verzia má vlastnú plnú cenu; bez nej sa LED objednať nedá
      if (s && led) {
        const sLed = cenaLedEur(s);
        if (sLed === null) return { ok: false, dovod: `led_nedostupne:${slug}` };
        cena = sLed;
      }
      // príplatok za nožičky — tá istá suma, akú zákazník vidí na detaile a v košíku
      if (s && cena !== null && p.nozicky === true) {
        const typ = p.nozickyTyp ?? NOZICKA_PREDVOLENA;
        // nožička, ktorá nemá cenu, sa objednať nedá
        if (!jeTypNozicky(typ) || !nozickyVPonuke().includes(typ)) {
          return { ok: false, dovod: `nozicky_nedostupne:${slug}` };
        }
        cena = Math.round((cena + nozickyZostava(s, typ).spolu) * 100) / 100;
      }
    } else if (p.druh === "akvarium") {
      cena = akvaria.find((a) => a.slug === slug)?.priceValue ?? null;
    }
    if (cena === null) return { ok: false, dovod: `neznamy_tovar:${slug}` };

    suma += cena * ks;
    overene.push({
      slug,
      druh: p.druh as "skrinka" | "akvarium",
      ks,
      cena,
      nozicky: p.nozicky === true,
      led: p.druh === "skrinka" && led,
    });
  }

  suma = Math.round(suma * 100) / 100;
  const doprava = dorucenie === "kurier" && suma > 0 ? KURIER : 0;
  const dopravaDohodou = dorucenie === "toptrans";
  const spolu = Math.round((suma + doprava) * 100) / 100;
  const zaloha = Math.round(spolu * ZALOHA_PODIEL * 100) / 100;
  const doplatok = Math.round((spolu - zaloha) * 100) / 100;

  if (zaloha < 1) return { ok: false, dovod: "prilis_nizka_zaloha" };
  return {
    ok: true,
    suma,
    doprava,
    dopravaDohodou,
    dorucenie,
    spolu,
    zaloha,
    doplatok,
    polozky: overene,
  };
}
