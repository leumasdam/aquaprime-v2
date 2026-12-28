"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import DoKosika from "../DoKosika";
import { cenaEur, cenaLedEur, type LedFarba, type Product } from "../products";
import { odkaz, type Jazyk } from "../jazyk";
import {
  NOZICKA_PREDVOLENA,
  NOZICKY,
  nozickyVPonuke,
  nozickyZostava,
  rozmerNozicky,
  UDALOST_NOZICKY,
  type TypNozicky,
} from "../nozicky";
import { SLOVNIKY } from "../preklady";

/** udalosť, ktorou panel oznamuje galérii zvolené podsvietenie (fotky s LED) */
export const UDALOST_LED = "aq:led";

type Svetlo = "bez" | LedFarba;

/** LED je od 28. 12. 2026 len teplá a studená biela, modrá z ponuky vypadla */
const BODKA: Record<LedFarba, string> = { zlta: "#ffd9a0", studena: "#c4dcff" };

/** celé eurá bez desatinných miest, inak vždy dve (69,20 €, nie 69,2 €) */
const eurText = (n: number, jazyk: Jazyk) => {
  const cele = Number.isInteger(n);
  return `${n.toLocaleString(jazyk === "en" ? "en-GB" : "sk-SK", {
    minimumFractionDigits: cele ? 0 : 2,
    maximumFractionDigits: cele ? 0 : 2,
  })} €`;
};

/**
 * Nákupná časť detailu skrinky: cena, podsvietenie, nožičky, košík a dopyt.
 *
 * Do 1. 12. 2026 sa LED dalo len pozrieť na fotkách, do košíka išla vždy
 * skrinka bez LED, hoci detail ukazoval aj cenu s LED. Podsvietenie sa teraz
 * vyberá tu, cena sa prepočíta a platba ho ráta z katalógu (suma.ts).
 * Dekor si zákazník vyberá v galérii vedľa (udalosť `aq:decor`).
 */
export default function NakupnyPanel({ p, jazyk = "sk" }: { p: Product; jazyk?: Jazyk }) {
  const tp = SLOVNIKY[jazyk].produkt;
  const td = SLOVNIKY[jazyk].detail;
  const zaklad = cenaEur(p);
  const sLed = cenaLedEur(p);
  const maCenu = zaklad !== null;

  const [svetlo, setSvetlo] = useState<Svetlo>("bez");
  const [nozicky, setNozicky] = useState(false);
  const [typ, setTyp] = useState<TypNozicky>(NOZICKA_PREDVOLENA);
  const [dekor, setDekor] = useState({
    id: p.decors[0].id,
    name: p.decors[0].name,
    image: p.decors[0].images[0] ?? p.cover,
    chyba: Boolean(p.decors[0].chyba),
  });

  useEffect(() => {
    const on = (e: Event) => setDekor((e as CustomEvent).detail);
    window.addEventListener("aq:decor", on);
    return () => window.removeEventListener("aq:decor", on);
  }, []);

  /* preklik z katalógu s LED filtrom (?led=zlta) — galéria ukáže LED fotky,
     tak nech je LED predvolené aj v objednávke */
  useEffect(() => {
    if (sLed === null) return;
    const led = new URLSearchParams(window.location.search).get("led");
    if (led === "zlta" || led === "studena") setSvetlo(led);
  }, [sLed]);

  const zvolSvetlo = (s: Svetlo) => {
    setSvetlo(s);
    window.dispatchEvent(new CustomEvent(UDALOST_LED, { detail: s }));
  };
  /* galéria dostane typ nožičky (alebo false) a ukáže jej fotku na skrinke */
  const zvolNozicky = (zap: boolean, t: TypNozicky = typ) => {
    setNozicky(zap);
    setTyp(t);
    window.dispatchEvent(new CustomEvent(UDALOST_NOZICKY, { detail: zap ? t : false }));
  };

  const led = sLed !== null && svetlo !== "bez" ? svetlo : null;
  /* nožičky, ktoré majú cenu; keď sú dve, zákazník si medzi nimi vyberá */
  const ponuka = nozickyVPonuke();
  const naVyber = ponuka.length > 1;
  const nohy = nozickyZostava(p, typ);
  const sNohami = (suma: number) =>
    nozicky ? Math.round((suma + nohy.spolu) * 100) / 100 : suma;
  const cena = sNohami(led ? (sLed as number) : (zaklad ?? 0));
  const priplatokLed = sLed !== null && zaklad !== null ? sLed - zaklad : null;

  const koncovkaNazov = tp.koncovkaNazov.replaceAll("{profil}", String(nohy.profil));
  const kus = (suma: number) => tp.nozickyKus.replace("{cena}", eurText(suma, jazyk));
  const nozickaNazov = (t: TypNozicky) => tp.nozickyNazov.replace("{rozmer}", rozmerNozicky(t));
  const nozickaParametre = (t: TypNozicky) =>
    tp.nozickyParametre.replace("{nosnost}", String(NOZICKY[t].nosnost));

  const variant = [
    p.dim,
    dekor.name,
    led ? td.ledVariant.replace("{farba}", td.farba[led]) : "",
    nozicky ? `${tp.nozickyVariant} ${rozmerNozicky(nohy.typ)}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const dopyt = new URLSearchParams({ skrinka: p.slug });
  if (nozicky) dopyt.set("nozicky", "1");
  if (svetlo !== "bez") dopyt.set("led", svetlo);

  return (
    <div className="nakup">
      <div className="pdetail__price">
        {maCenu ? `${tp.cena} ${eurText(cena, jazyk)}` : tp.naDopyt}
        {maCenu && sLed !== null && !led && (
          <span className="pdetail__price-led">
            {td.sLed} {eurText(sNohami(sLed), jazyk)}
          </span>
        )}
        {!maCenu && <span className="pdetail__price-led">{tp.naDopytPozn}</span>}
      </div>

      {/* LED sa dá objednať len tam, kde má LED verzia cenu */}
      {sLed !== null && priplatokLed !== null && (
        <div className="pgal__led nakup__volba" role="radiogroup" aria-label={td.podsvietenieVolba}>
          <span className="pgal__led-label">{td.podsvietenieVolba}</span>
          <div className="pgal__led-vyber">
            {(["bez", "zlta", "studena"] as Svetlo[]).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={svetlo === s}
                className={`pgal__ledbtn${svetlo === s ? " is-on" : ""}`}
                onClick={() => zvolSvetlo(s)}
              >
                {/* bodka drží s názvom farby — na úzkom displeji by inak ostala sama v riadku */}
                <span className="nakup__ledmeno">
                  {s !== "bez" && <span className="pgal__ledbod" style={{ background: BODKA[s] }} aria-hidden />}
                  {s === "bez" ? td.bezLed : td.farbaNazov[s]}
                </span>
                {s !== "bez" && (
                  <span className="nakup__plus">
                    {td.ledPriplatok.replace("{cena}", eurText(priplatokLed, jazyk))}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pgal__led nakup__volba" role="radiogroup" aria-label={tp.nozickyVolba}>
        <span className="pgal__led-label">{tp.nozickyVolba}</span>
        <div className="pgal__led-vyber">
          {[
            { zap: false, label: tp.nozickyBez },
            { zap: true, label: tp.nozickyS },
          ].map((v) => (
            <button
              key={String(v.zap)}
              type="button"
              role="radio"
              aria-checked={nozicky === v.zap}
              className={`pgal__ledbtn${nozicky === v.zap ? " is-on" : ""}`}
              onClick={() => zvolNozicky(v.zap)}
            >
              {v.label}
            </button>
          ))}
        </div>
        {/* Po zapnutí hneď ukázať, čo presne zákazník dostane (fotky od klienta, 24. 12. 2026).
            Keď majú cenu obe nožičky, karta nožičky je zároveň prepínač (28. 12. 2026). */}
        {nozicky && (
          <div
            className="nakup__nozicky"
            role={naVyber ? "radiogroup" : undefined}
            aria-label={naVyber ? tp.nozickyVyber : undefined}
          >
            {naVyber && <p className="nakup__nozicky-vyber">{tp.nozickyVyber}</p>}
            {ponuka.map((t) =>
              naVyber ? (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={typ === t}
                  className={`nakup__noha${typ === t ? " is-on" : ""}`}
                  onClick={() => zvolNozicky(true, t)}
                >
                  <Image src={NOZICKY[t].foto} alt="" width={480} height={480} sizes="96px" />
                  <span className="nakup__noha-text">
                    <b>{nozickaNazov(t)}</b>
                    {nozickaParametre(t)}
                    <span className="nakup__nozicky-cena">{kus(NOZICKY[t].cena ?? 0)}</span>
                  </span>
                </button>
              ) : (
                <figure key={t}>
                  <Image src={NOZICKY[t].foto} alt={nozickaNazov(t)} width={480} height={480} sizes="96px" />
                  <figcaption>
                    <b>{nozickaNazov(t)}</b>
                    {nozickaParametre(t)}
                    <span className="nakup__nozicky-cena">{kus(nohy.nozicka)}</span>
                  </figcaption>
                </figure>
              )
            )}
            <figure className={naVyber ? "nakup__nozicky-koncovka" : undefined}>
              <Image src="/nozicky/koncovka.webp" alt={koncovkaNazov} width={480} height={480} sizes="96px" />
              <figcaption>
                <b>{koncovkaNazov}</b>
                {tp.koncovkaParametre.replace("{nosnost}", String(nohy.nosnostKoncovky))}
                <span className="nakup__nozicky-cena">{kus(nohy.koncovka)}</span>
              </figcaption>
            </figure>
          </div>
        )}
        {nozicky && (
          <p className="pdetail__nozicky-pozn">
            {tp.nozickySuhrn
              .replace("{noha}", eurText(nohy.noha, jazyk))
              .replace("{sirka}", String(p.w))
              .replace("{pocet}", String(nohy.pocet))
              .replace("{spolu}", eurText(nohy.spolu, jazyk))}
          </p>
        )}
      </div>

      {/* Rozmery bez ceny a dekory bez fotky sa nedajú objednať, vedú na dopyt. */}
      <div className="pdetail__actions">
        {maCenu && !dekor.chyba && (
          <DoKosika
            popis={tp.doKosika}
            jazyk={jazyk}
            polozka={{
              // každá kombinácia dekoru, LED a nožičiek je v košíku samostatná položka
              id: `skrinka-${p.slug}-${dekor.id}${led ? `-led-${led}` : ""}${
                nozicky ? `-nozicky${nohy.typ === NOZICKA_PREDVOLENA ? "" : `-${nohy.typ}`}` : ""
              }`,
              druh: "skrinka",
              slug: p.slug,
              nazov: p.name,
              variant,
              cena,
              obrazok: dekor.image,
              nozicky,
              ...(nozicky && { nozickyTyp: nohy.typ }),
              ...(led && { led }),
            }}
          />
        )}
        <Link
          href={odkaz(`/dopyt?${dopyt}`, jazyk)}
          className={maCenu && !dekor.chyba ? "btn-outline" : "btn-cyan"}
        >
          {tp.opytatSa} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
