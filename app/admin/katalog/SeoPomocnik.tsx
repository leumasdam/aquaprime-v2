"use client";

import { useState } from "react";
import type { Product } from "../../products";
import { kontrolaSeo, normalizuj, popisStranky, textSkrinky, titulokStranky } from "./seo";

/**
 * SEO pomocník pri skrinke (1. 12. 2026): náhľad v Google, kontrola textov,
 * aktuálne kľúčové slová a tipy, ako písať. Všetko sa počíta z toho, čo je
 * práve vo formulári, takže sa mení pri písaní.
 */

type Fraza = { fraza: string; tento: boolean };
type Gsc = {
  configured: boolean;
  riadky?: { dopyt: string; zobrazenia: number; kliky: number; pozicia: number }[];
  chyba?: string;
};

const skrat = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

const TIPY: [string, string][] = [
  [
    "SEO titulok",
    "Do 60 znakov. Na začiatok to, čo ľudia hľadajú, potom vyhotovenie a značku. Napríklad „Skrinka pod akvárium 80×35×80 cm Premium | AQUAPRIME“.",
  ],
  [
    "SEO popis",
    "120 až 155 znakov, jedna alebo dve vety. Pre aké akvárium skrinka je, čím sa líši a čo zákazník získa, napríklad výber dekorov alebo LED. Google ho ukáže pod titulkom.",
  ],
  [
    "Popis skrinky",
    "Píšte pre človeka, nie pre Google. Rozmer a pre akú nádrž, z čoho je, čo je za dvierkami, ako sa osadí a vyrovná. Kľúčové slovo stačí raz či dvakrát prirodzene.",
  ],
  [
    "Každá skrinka iný text",
    "Nekopírujte ten istý popis do všetkých rozmerov. Google z rovnakých stránok ukáže len jednu. Stačí pár viet, ktoré sedia práve na tento rozmer.",
  ],
  [
    "Ďalšie texty a otázky",
    "Odpovedajte na to, čo sa zákazníci pýtajú telefonicky alebo v správach. Jedna téma, jeden nadpis. Odpoveď na otázku v dvoch či troch vetách.",
  ],
  [
    "Len overené fakty",
    "Nosnosť, záruku, hrúbky či termíny píšte len vtedy, keď ich máte overené. Nepresné číslo zákazníka odradí viac, než keď chýba.",
  ],
];

export default function SeoPomocnik({ draft }: { draft: Product }) {
  const [frazy, setFrazy] = useState<Fraza[] | null>(null);
  const [gsc, setGsc] = useState<Gsc | null>(null);
  const [nacitavam, setNacitavam] = useState(false);
  const [chyba, setChyba] = useState("");
  const [skopirovane, setSkopirovane] = useState("");

  const titulok = titulokStranky(draft);
  const popis = popisStranky(draft);
  const kontroly = kontrolaSeo(draft);
  const splnene = kontroly.filter((k) => k.ok).length;
  const text = textSkrinky(draft);

  const nacitaj = async () => {
    setNacitavam(true);
    setChyba("");
    try {
      const q = new URLSearchParams({ slug: draft.slug, w: String(draft.w), d: String(draft.d) });
      const r = await fetch(`/api/admin/klucove-slova?${q}`);
      const data = await r.json();
      if (!r.ok) throw new Error(data?.chyba ?? "Návrhy sa nepodarilo načítať.");
      setFrazy(data.frazy ?? []);
      setGsc(data.gsc ?? null);
    } catch (e) {
      setChyba(e instanceof Error ? e.message : "Návrhy sa nepodarilo načítať.");
    } finally {
      setNacitavam(false);
    }
  };

  const kopiruj = (s: string) => {
    navigator.clipboard?.writeText(s).catch(() => null);
    setSkopirovane(s);
    setTimeout(() => setSkopirovane((x) => (x === s ? "" : x)), 1500);
  };

  return (
    <div className="seo">
      {/* ---- náhľad vo výsledkoch Google ---- */}
      <div className="kt-pole">
        <span>Takto to uvidí človek v Google</span>
        <div className="seo__google">
          <span className="seo__google-url">aquaprime.sk › skrinky › {draft.slug || "…"}</span>
          <span className="seo__google-titulok">{skrat(titulok, 62)}</span>
          <span className="seo__google-popis">{skrat(popis, 158)}</span>
        </div>
      </div>

      {/* ---- kontrola ---- */}
      <div className="kt-pole">
        <span>
          Kontrola textov <small className="kt-pocitadlo">{splnene} / {kontroly.length} v poriadku</small>
        </span>
        <ul className="seo__kontrola">
          {kontroly.map((k) => (
            <li key={k.text} className={k.ok ? "is-ok" : "is-zle"}>
              <span aria-hidden>{k.ok ? "✓" : "!"}</span>
              <span>
                {k.text}
                {!k.ok && k.rada && <small>{k.rada}</small>}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* ---- kľúčové slová ---- */}
      <div className="kt-pole">
        <span>Kľúčové slová</span>
        <p className="kt-pozn kt-pozn--tlmena">
          Čo ľudia na Slovensku práve píšu do Google, obnovuje sa každý deň. Ukazuje, čo hľadajú, nie koľko ľudí.
          Zelené už v textoch skrinky máte. Kliknutím frázu skopírujete.
        </p>
        {!frazy && (
          <button type="button" className="kt-odkaz" onClick={nacitaj} disabled={nacitavam || !draft.w || !draft.d}>
            {nacitavam ? "Načítavam…" : "Načítať aktuálne frázy"}
          </button>
        )}
        {chyba && <em>{chyba}</em>}
        {frazy && (
          <>
            <div className="seo__frazy">
              {frazy.map((f) => {
                const pouzita = text.includes(normalizuj(f.fraza));
                return (
                  <button
                    key={f.fraza}
                    type="button"
                    className={`seo__fraza${pouzita ? " is-pouzita" : ""}${f.tento ? " is-tento" : ""}`}
                    title={pouzita ? "Už je v textoch skrinky" : "Kliknutím skopírujete"}
                    onClick={() => kopiruj(f.fraza)}
                  >
                    {pouzita && <span aria-hidden>✓ </span>}
                    {skopirovane === f.fraza ? "skopírované" : f.fraza}
                  </button>
                );
              })}
              {!frazy.length && <p className="kt-pozn kt-pozn--tlmena">Google k tomuto rozmeru nič nenavrhol.</p>}
            </div>
            <p className="kt-pozn kt-pozn--tlmena">
              Orámované frázy obsahujú rozmer tejto skrinky.{" "}
              <button type="button" className="kt-odkaz kt-odkaz--vriadku" onClick={nacitaj} disabled={nacitavam}>
                Načítať znova
              </button>
            </p>
          </>
        )}

        {gsc && (
          <div className="seo__gsc">
            <span className="seo__gsc-titul">Skutočné hľadania, pri ktorých sa táto skrinka ukázala v Google (90 dní)</span>
            {!gsc.configured ? (
              <p className="kt-pozn kt-pozn--tlmena">
                Začne sa plniť po spustení webu a pripojení Search Console.
              </p>
            ) : gsc.chyba ? (
              <em>{gsc.chyba}</em>
            ) : gsc.riadky?.length ? (
              <table>
                <thead>
                  <tr>
                    <th>Hľadanie</th>
                    <th>Zobrazenia</th>
                    <th>Kliky</th>
                    <th>Pozícia</th>
                  </tr>
                </thead>
                <tbody>
                  {gsc.riadky.map((r) => (
                    <tr key={r.dopyt}>
                      <td>{r.dopyt}</td>
                      <td>{r.zobrazenia}</td>
                      <td>{r.kliky}</td>
                      <td>{r.pozicia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="kt-pozn kt-pozn--tlmena">Zatiaľ žiadne. Google stránku ešte neukazuje, alebo je web zamknutý.</p>
            )}
          </div>
        )}
      </div>

      {/* ---- tipy ---- */}
      <details className="seo__tipy">
        <summary>Ako písať texty, aby ich Google aj zákazník ocenili</summary>
        <dl>
          {TIPY.map(([nadpis, text]) => (
            <div key={nadpis}>
              <dt>{nadpis}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
