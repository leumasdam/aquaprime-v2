"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import DoKosika from "../DoKosika";
import { cenaEur, cenaLedEur, type LedFarba, type Product } from "../products";
import { odkaz, type Jazyk } from "../jazyk";
import { NOZICKY_PRIPLATOK, UDALOST_NOZICKY } from "../nozicky";
import { SLOVNIKY } from "../preklady";

/** udalosť, ktorou panel oznamuje galérii zvolené podsvietenie (fotky s LED) */
export const UDALOST_LED = "aq:led";

type Svetlo = "bez" | LedFarba;

const BODKA: Record<LedFarba, string> = { zlta: "#ffd9a0", modra: "#5fb8ff" };

const eurText = (n: number, jazyk: Jazyk) =>
  `${n.toLocaleString(jazyk === "en" ? "en-GB" : "sk-SK")} €`;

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
    if (led === "zlta" || led === "modra") setSvetlo(led);
  }, [sLed]);

  const zvolSvetlo = (s: Svetlo) => {
    setSvetlo(s);
    window.dispatchEvent(new CustomEvent(UDALOST_LED, { detail: s }));
  };
  const zvolNozicky = (zap: boolean) => {
    setNozicky(zap);
    window.dispatchEvent(new CustomEvent(UDALOST_NOZICKY, { detail: zap }));
  };

  const led = sLed !== null && svetlo !== "bez" ? svetlo : null;
  const cena =
    (led ? (sLed as number) : (zaklad ?? 0)) + (nozicky ? (NOZICKY_PRIPLATOK ?? 0) : 0);
  const priplatokLed = sLed !== null && zaklad !== null ? sLed - zaklad : null;

  const variant = [
    p.dim,
    dekor.name,
    led ? td.ledVariant.replace("{farba}", td.farba[led]) : "",
    nozicky
      ? `${tp.nozickyVariant}${NOZICKY_PRIPLATOK === null ? ` (${tp.nozickyVariantNaDopyt})` : ""}`
      : "",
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
            {td.sLed} {eurText(sLed + (nozicky ? (NOZICKY_PRIPLATOK ?? 0) : 0), jazyk)}
          </span>
        )}
        {!maCenu && <span className="pdetail__price-led">{tp.naDopytPozn}</span>}
      </div>

      {/* LED sa dá objednať len tam, kde má LED verzia cenu */}
      {sLed !== null && priplatokLed !== null && (
        <div className="pgal__led nakup__volba" role="radiogroup" aria-label={td.podsvietenieVolba}>
          <span className="pgal__led-label">{td.podsvietenieVolba}</span>
          <div className="pgal__led-vyber">
            {(["bez", "zlta", "modra"] as Svetlo[]).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={svetlo === s}
                className={`pgal__ledbtn${svetlo === s ? " is-on" : ""}`}
                onClick={() => zvolSvetlo(s)}
              >
                {s !== "bez" && <span className="pgal__ledbod" style={{ background: BODKA[s] }} aria-hidden />}
                {s === "bez" ? td.bezLed : td.farbaNazov[s]}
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
        {/* Po zapnutí hneď ukázať, čo presne zákazník dostane (fotky od klienta, 24. 12. 2026) */}
        {nozicky && (
          <div className="nakup__nozicky">
            <figure>
              <Image src="/nozicky/nozicka.webp" alt={tp.nozickyNazov} width={480} height={480} sizes="96px" />
              <figcaption>
                <b>{tp.nozickyNazov}</b>
                {tp.nozickyParametre}
              </figcaption>
            </figure>
            <figure>
              <Image src="/nozicky/koncovka.webp" alt={tp.koncovkaNazov} width={480} height={480} sizes="96px" />
              <figcaption>
                <b>{tp.koncovkaNazov}</b>
                {tp.koncovkaParametre}
              </figcaption>
            </figure>
          </div>
        )}
        {nozicky && (
          <p className="pdetail__nozicky-pozn">
            {NOZICKY_PRIPLATOK === null
              ? maCenu
                ? tp.nozickyNaDopyt
                : tp.nozickyVPonuke
              : `${tp.nozickyPriplatok}: +${eurText(NOZICKY_PRIPLATOK, jazyk)}`}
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
              id: `skrinka-${p.slug}-${dekor.id}${led ? `-led-${led}` : ""}${nozicky ? "-nozicky" : ""}`,
              druh: "skrinka",
              slug: p.slug,
              nazov: p.name,
              variant,
              cena,
              obrazok: dekor.image,
              nozicky,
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
