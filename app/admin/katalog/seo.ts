import { automatickyTitulok, type Product } from "../../products";

/**
 * Pomôcky pre SEO časť formulára skrinky (1. 12. 2026): porovnanie fráz
 * a kontrola textov. Pravidlá sú zámerne jednoduché a čitateľné pre
 * majiteľa, nie úplný SEO audit.
 */

/** porovnanie bez diakritiky a veľkosti písmen, „80 × 35" = „80x35" */
export function normalizuj(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/(\d)\s*[x×]\s*(\d)/g, "$1x$2")
    .replace(/\s+/g, " ")
    .trim();
}

/** všetok text skrinky, ktorý vidí Google */
export function textSkrinky(p: Product): string {
  return normalizuj(
    [
      p.seoTitulok ?? "",
      p.seoPopis ?? "",
      p.desc,
      ...p.features,
      ...(p.texty ?? []).flatMap((t) => [t.nadpis, t.text]),
      ...(p.otazky ?? []).flatMap((o) => [o.otazka, o.odpoved]),
    ].join(" ")
  );
}

/** titulok, aký web naozaj použije (vlastný alebo automatický) */
export const titulokStranky = (p: Product) => p.seoTitulok?.trim() || automatickyTitulok(p.name);
/** popis, aký web naozaj použije */
export const popisStranky = (p: Product) => p.seoPopis?.trim() || p.desc.slice(0, 300);

export type Kontrola = { ok: boolean; text: string; rada?: string };

const HLAVNE = ["skrinka pod akvarium", "stolik pod akvarium", "podstavec pod akvarium", "akvarijna skrinka"];

export function kontrolaSeo(p: Product): Kontrola[] {
  const titulok = titulokStranky(p);
  const popis = popisStranky(p);
  const tN = normalizuj(titulok);
  const pN = normalizuj(popis);
  const rozmer = `${p.w}x${p.d}`;
  const slov = p.desc.trim().split(/\s+/).filter(Boolean).length;
  const ineTexty = (p.texty ?? []).length + (p.otazky ?? []).length;
  return [
    {
      ok: titulok.length >= 30 && titulok.length <= 60,
      text: `Titulok má ${titulok.length} znakov`,
      rada: "Ideálne 30 až 60. Dlhší Google skráti, kratší nevyužije miesto.",
    },
    {
      ok: HLAVNE.some((h) => tN.includes(h)),
      text: "Titulok obsahuje „skrinka pod akvárium“ alebo „stolík pod akvárium“",
      rada: "Tak ľudia skrinku hľadajú. Dajte to na začiatok titulku.",
    },
    {
      ok: tN.includes(rozmer),
      text: `Titulok obsahuje rozmer ${p.w}×${p.d}`,
      rada: "Ľudia hľadajú podľa rozmeru akvária, napríklad „skrinka pod akvárium 80x35“.",
    },
    {
      ok: popis.length >= 120 && popis.length <= 160,
      text: `Popis pre Google má ${popis.length} znakov`,
      rada: p.seoPopis ? "Ideálne 120 až 155." : "Zatiaľ sa berie začiatok popisu skrinky. Napíšte vlastný, 120 až 155 znakov.",
    },
    {
      ok: pN.includes(rozmer) || HLAVNE.some((h) => pN.includes(h)),
      text: "Popis pre Google spomína rozmer alebo skrinku pod akvárium",
    },
    {
      ok: slov >= 80,
      text: `Popis skrinky má ${slov} slov`,
      rada: "Aspoň 80 slov. Pre aké akvárium je, z čoho je, čo je za dvierkami, ako sa osadí.",
    },
    {
      ok: ineTexty > 0,
      text: "Skrinka má vlastný text alebo otázku",
      rada: "Nepovinné, ale pomôže to odlíšiť stránku od ostatných rozmerov.",
    },
  ];
}
