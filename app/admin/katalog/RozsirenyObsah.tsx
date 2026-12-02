"use client";

import { automatickyTitulok, type Product } from "../../products";
import SeoPomocnik from "./SeoPomocnik";

/**
 * Vlastný obsah detailu skrinky, ktorý dopisuje majiteľ (od 1. 12. 2026):
 * SEO titulok a popis, ďalšie parametre, textové sekcie a otázky.
 *
 * Majiteľ píše len text. Web ho vloží do hotových sekcií detailu
 * (tabuľka parametrov, popis, časté otázky), takže vzhľad ostane
 * jednotný bez ohľadu na to, čo a koľko sa dopíše. Prázdne riadky sa
 * pri uložení zahodia (app/katalog/kontrola.ts).
 */

type Pole<T> = { kluc: keyof T & string; nazov: string; viacriadkove?: boolean; placeholder?: string };

function ZoznamBlokov<T extends Record<string, string>>({
  nazov,
  pozn,
  polozky,
  polia,
  prazdna,
  pridat,
  onZmena,
}: {
  nazov: string;
  pozn: string;
  polozky: T[];
  polia: Pole<T>[];
  prazdna: T;
  pridat: string;
  onZmena: (nove: T[]) => void;
}) {
  const zmenPolozku = (i: number, z: Partial<T>) =>
    onZmena(polozky.map((x, k) => (k === i ? { ...x, ...z } : x)));
  return (
    <div className="kt-pole">
      <span>{nazov}</span>
      <p className="kt-pozn kt-pozn--tlmena">{pozn}</p>
      {polozky.map((x, i) => (
        <div className="kt-blok" key={i}>
          <div className="kt-blok__polia">
            {polia.map((f) =>
              f.viacriadkove ? (
                <textarea
                  key={f.kluc}
                  className="kt-vstup"
                  rows={3}
                  aria-label={f.nazov}
                  placeholder={f.placeholder ?? f.nazov}
                  value={x[f.kluc]}
                  onChange={(e) => zmenPolozku(i, { [f.kluc]: e.target.value } as Partial<T>)}
                />
              ) : (
                <input
                  key={f.kluc}
                  className="kt-vstup"
                  aria-label={f.nazov}
                  placeholder={f.placeholder ?? f.nazov}
                  value={x[f.kluc]}
                  onChange={(e) => zmenPolozku(i, { [f.kluc]: e.target.value } as Partial<T>)}
                />
              )
            )}
          </div>
          <div className="kt-blok__ovladace">
            <button
              type="button"
              aria-label="Posunúť vyššie"
              disabled={i === 0}
              onClick={() => {
                const n = [...polozky];
                [n[i - 1], n[i]] = [n[i], n[i - 1]];
                onZmena(n);
              }}
            >
              ↑
            </button>
            <button
              type="button"
              aria-label="Odstrániť"
              onClick={() => onZmena(polozky.filter((_, k) => k !== i))}
            >
              ×
            </button>
          </div>
        </div>
      ))}
      <button type="button" className="kt-odkaz" onClick={() => onZmena([...polozky, { ...prazdna }])}>
        + {pridat}
      </button>
    </div>
  );
}

function Pocitadlo({ text, odporucane }: { text: string; odporucane: number }) {
  const n = text.trim().length;
  return (
    <small className={`kt-pocitadlo${n > odporucane ? " is-vela" : ""}`}>
      {n} / {odporucane}
    </small>
  );
}

export default function RozsirenyObsah({
  draft,
  zmen,
}: {
  draft: Product;
  zmen: (z: Partial<Product>) => void;
}) {
  const seoTitulok = draft.seoTitulok ?? "";
  const seoPopis = draft.seoPopis ?? "";
  return (
    <>
      <h2 className="ad-h2">Ďalší obsah a SEO</h2>
      <div className="kt-karta">
        <p className="kt-pozn kt-pozn--tlmena">
          Všetko tu je nepovinné. Text sa na webe ukáže v rovnakom štýle ako zvyšok detailu skrinky,
          stačí ho napísať. Ukáže sa len v slovenskej verzii.
        </p>

        <label className="kt-pole">
          <span>
            SEO titulok <Pocitadlo text={seoTitulok} odporucane={60} />
          </span>
          <input
            className="kt-vstup"
            value={seoTitulok}
            placeholder={`Prázdne = použije sa: ${automatickyTitulok(draft.name)}`}
            onChange={(e) => zmen({ seoTitulok: e.target.value })}
          />
        </label>
        <label className="kt-pole">
          <span>
            SEO popis <Pocitadlo text={seoPopis} odporucane={155} />
          </span>
          <textarea
            className="kt-vstup"
            rows={2}
            value={seoPopis}
            placeholder="Krátky popis do výsledkov vyhľadávania. Keď ostane prázdny, použije sa začiatok popisu."
            onChange={(e) => zmen({ seoPopis: e.target.value })}
          />
        </label>

        <SeoPomocnik draft={draft} />

        <ZoznamBlokov
          nazov="Ďalšie parametre"
          pozn="Pridajú sa na koniec tabuľky parametrov, napríklad hrúbka dosky alebo nosnosť, keď ju máte overenú."
          polozky={draft.parametre ?? []}
          polia={[
            { kluc: "nazov", nazov: "Názov", placeholder: "Názov, napr. Hrúbka dosky" },
            { kluc: "hodnota", nazov: "Hodnota", placeholder: "Hodnota, napr. 18 mm" },
          ]}
          prazdna={{ nazov: "", hodnota: "" }}
          pridat="Pridať parameter"
          onZmena={(parametre) => zmen({ parametre })}
        />

        <ZoznamBlokov
          nazov="Ďalšie texty"
          pozn="Odseky s nadpisom pod popisom skrinky. Nový odsek vznikne prázdnym riadkom."
          polozky={draft.texty ?? []}
          polia={[
            { kluc: "nadpis", nazov: "Nadpis", placeholder: "Nadpis, napr. Ako skrinku osadiť" },
            { kluc: "text", nazov: "Text", viacriadkove: true },
          ]}
          prazdna={{ nadpis: "", text: "" }}
          pridat="Pridať text"
          onZmena={(texty) => zmen({ texty })}
        />

        <ZoznamBlokov
          nazov="Otázky a odpovede"
          pozn="Ukážu sa v častých otázkach pred všeobecnými a dostanú sa aj do výsledkov vyhľadávania."
          polozky={draft.otazky ?? []}
          polia={[
            { kluc: "otazka", nazov: "Otázka" },
            { kluc: "odpoved", nazov: "Odpoveď", viacriadkove: true },
          ]}
          prazdna={{ otazka: "", odpoved: "" }}
          pridat="Pridať otázku"
          onZmena={(otazky) => zmen({ otazky })}
        />
      </div>
    </>
  );
}
