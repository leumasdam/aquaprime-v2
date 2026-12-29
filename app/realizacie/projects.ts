/**
 * Realizácie: fotky v galérii na /realizacie.
 *
 * Od 29. 12. 2026 si ich klient spravuje sám v administrácii (sekcia
 * Realizácie). Uložený zoznam leží v úložisku ako kolekcia „realizacie".
 * Kým klient nič neuloží, platí zoznam `projects` nižšie.
 *
 * Súbor je čistý (nič zo servera), aby ho vedel použiť web, API aj editor
 * v prehliadači. Čítanie z úložiska je v app/katalog/realizacie.ts.
 */

import type { Chyba } from "../katalog/kontrola";

export const categories = ["Všetky zábery", "Zariadené akváriá", "Pred zariadením", "Konštrukcie"] as const;
export type Category = (typeof categories)[number];

/** kategórie, do ktorých sa dá fotka zaradiť (bez filtra „Všetky zábery") */
export const KATEGORIE_FOTIEK = categories.slice(1) as Category[];

/* review = vecný popis záberu (nie zákaznícka recenzia — ilustračné výpovede boli
   nahradené popismi podľa auditu textov 11. 9. 2026) */
export type Project = {
  id: string;
  /** adresa fotky: pôvodná z /realizacie/galeria alebo nahratá v administrácii (/foto/…) */
  src: string;
  category: Category;
  /** nadpis karty; môže byť prázdny, karta potom ukáže len fotku */
  title: string;
  /** malý riadok nad nadpisom, napr. „Dubový dekor / rastlinné akvárium" */
  detail: string;
  /** veta pod nadpisom */
  review: string;
  /** popis fotky pre čítačky a vyhľadávače; prázdny sa dopočíta z nadpisu */
  alt: string;
};

const G = "/realizacie/galeria/";

// Pôvodné zábery. Nepridávať zákaznícke recenzie ani Review schema.
export const projects: Project[] = [
  { id: "dubovy-interier", src: `${G}dubovy-interier.webp`, category: "Zariadené akváriá", title: "Akvárium so skrinkou v dubovom dekore", detail: "Dubový dekor / rastlinné akvárium", review: "Zostava s drevodekorom a rastlinným akváriom.", alt: "Rastlinné akvárium na skrinke v dubovom dekore v svetlom interiéri" },
  { id: "dub-detail", src: `${G}dub-detail.webp`, category: "Zariadené akváriá", title: "Detail skrinky v dubovom dekore", detail: "Dubový dekor / detail zostavy", review: "Pohľad na povrch a čelnú časť skrinky.", alt: "Detail husto osadeného rastlinného akvária na dvojdverovej skrinke s dubovým dekorom" },
  { id: "biela-hotova", src: `${G}biela-hotova.webp`, category: "Zariadené akváriá", title: "Biela zostava po zariadení akvária", detail: "Biela zostava / po zariadení", review: "Akvárium po doplnení substrátu a dekorácií.", alt: "Zariadené akvárium s koreňmi a svetlým pieskom na bielej skrinke pri žltej stene" },
  { id: "biela-montaz", src: `${G}biela-montaz.webp`, category: "Pred zariadením", title: "Biela zostava so závesným osvetlením", detail: "Biela skrinka / závesné osvetlenie", review: "Nádrž so skrinkou pred napustením a zariadením.", alt: "Prázdna otvorená nádrž na bielej trojdverovej skrinke so závesným svetlom" },
  { id: "biela-pred", src: `${G}biela-pred.webp`, category: "Pred zariadením", title: "Biela zostava pred zariadením", detail: "Biela zostava / pred zariadením", review: "Pohľad na osadenú skrinku a prázdnu nádrž.", alt: "Prázdne akvárium s bielym krytom a skrinkou vedľa televízora" },
  { id: "konstrukcia", src: `${G}konstrukcia.webp`, category: "Konštrukcie", title: "Oceľový rám s dubovým dekorom", detail: "Oceľová konštrukcia / dubový dekor", review: "Otvorené vyhotovenie s policami a uzavretou spodnou časťou.", alt: "Vysoká čierna kovová konštrukcia s policami a spodnou skrinkou v dubovom dekore" },
];

export const photo = (project: Project) => project.src;

/** Dvojica pre porovnanie pred / po. Je pevná, aby ju zmeny v galérii nerozbili. */
export const FOTO_PRED = `${G}biela-pred.webp`;
export const FOTO_PO = `${G}biela-hotova.webp`;

/* ---------------- kontrola a zjednotenie tvaru ---------------- */

/** najviac fotiek v galérii — strop proti omylu, nie obchodné pravidlo */
export const REALIZACIE_LIMIT = 200;

export const DLZKY = { title: 90, detail: 70, review: 220, alt: 160 } as const;

const ID_VZOR = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** fotka musí byť z pôvodnej galérie alebo z úložiska administrácie */
export function povolenaFotkaRealizacie(src: unknown): src is string {
  if (typeof src !== "string" || src.includes("..") || /[\s"'<>]/.test(src)) return false;
  return (
    /^\/realizacie\/galeria\/[\w-]+\.webp$/i.test(src) ||
    /^\/foto\/katalog(-test)?\/fotky\/[\w\-/]+\.(webp|png|jpe?g)$/i.test(src)
  );
}

const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

/** Jedna fotka v jednotnom tvare. Nič nevyhadzuje — chyby hlási chybyRealizacii(). */
export function normalizujRealizaciu(v: unknown): Project {
  const z = (typeof v === "object" && v !== null ? v : {}) as Record<string, unknown>;
  return {
    id: typeof z.id === "string" ? z.id.trim().slice(0, 60) : "",
    src: typeof z.src === "string" ? z.src.trim() : "",
    category: KATEGORIE_FOTIEK.includes(z.category as Category) ? (z.category as Category) : KATEGORIE_FOTIEK[0],
    title: text(z.title, DLZKY.title),
    detail: text(z.detail, DLZKY.detail),
    review: text(z.review, DLZKY.review),
    alt: text(z.alt, DLZKY.alt),
  };
}

export function normalizujRealizacie(v: unknown): Project[] {
  return Array.isArray(v) ? v.map(normalizujRealizaciu) : [];
}

/** Čo bráni uloženiu galérie. Prázdne pole = dá sa uložiť. */
export function chybyRealizacii(zoznam: Project[]): Chyba[] {
  const chyby: Chyba[] = [];
  if (zoznam.length === 0) chyby.push({ slug: "", pole: "zoznam", sprava: "Galéria musí mať aspoň jednu fotku." });
  if (zoznam.length > REALIZACIE_LIMIT)
    chyby.push({ slug: "", pole: "zoznam", sprava: `Galéria môže mať najviac ${REALIZACIE_LIMIT} fotiek.` });
  const videne = new Set<string>();
  zoznam.forEach((p, i) => {
    const kde = `${i + 1}. fotka`;
    if (!ID_VZOR.test(p.id)) chyby.push({ slug: p.id, pole: "id", sprava: `${kde} má neplatné označenie.` });
    else if (videne.has(p.id)) chyby.push({ slug: p.id, pole: "id", sprava: `${kde} je v zozname dvakrát.` });
    videne.add(p.id);
    if (!povolenaFotkaRealizacie(p.src))
      chyby.push({ slug: p.id, pole: "src", sprava: `${kde} nemá platnú adresu. Nahrajte ju znova.` });
  });
  return chyby;
}

/** Popis fotky pre čítačky: vlastný, inak nadpis, inak kategória. */
export function altFotky(p: Project, kategoria: string): string {
  return p.alt || p.title || `${kategoria} – realizácia AQUAPRIME`;
}
