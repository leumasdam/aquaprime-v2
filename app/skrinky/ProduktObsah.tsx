import type { CSSProperties } from "react";
import { cenaEur, type Product, type Tier } from "../products";
import { nacitajSkrinky } from "../katalog/skrinky";
import { nacitajAkvaria } from "../katalog/akvaria";
import { odkaz, radText, type Jazyk } from "../jazyk";
import type { Slovnik } from "../preklady";
import ProductGallery from "../ProductGallery";
import NakupnyPanel from "./NakupnyPanel";
import Drobcek from "../Drobcek";
import {
  AkvariaNaSkrinku,
  CasteOtazky,
  PopisAParametre,
  PorovnanieVyhotoveni,
  RozmeryRadu,
  otazkyPreLd,
} from "./DetailSekcie";

const ACCENT: Record<Tier, string> = {
  premium: "var(--gold)",
  standard: "var(--cyan)",
  basic: "#8ea9b4",
};

/* Ikony k riadkom o výrobe, zálohe a doprave v nákupnej časti. */
const INFO_IKONY = [
  <svg key="vyroba" viewBox="0 0 24 24" aria-hidden>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>,
  <svg key="zaloha" viewBox="0 0 24 24" aria-hidden>
    <rect x="3.5" y="6" width="17" height="12" rx="1.5" />
    <path d="M3.5 10h17M7 14.5h3" />
  </svg>,
  <svg key="doprava" viewBox="0 0 24 24" aria-hidden>
    <path d="M2.5 7h11v9h-11zM13.5 10h4l3 3v3h-7z" />
    <circle cx="6.5" cy="17.5" r="1.6" />
    <circle cx="17" cy="17.5" r="1.6" />
  </svg>,
];

/**
 * Detail skrinky. Od 1. 12. 2026 podľa smeru „B": hore galéria a nákupná
 * časť (cena, LED, nožičky, výroba, záloha, doprava), pod ňou iné rozmery
 * radu, porovnanie vyhotovení, popis s parametrami a nákresom, akváriá,
 * ktoré na skrinku sadnú, a časté otázky. Obsahom vychádza z produktových
 * kariet veľkých akvaristických obchodov, dizajnom z vlastného webu.
 */
export default async function ProduktObsah({
  p,
  t,
  jazyk,
}: {
  p: Product;
  t: Slovnik;
  jazyk: Jazyk;
}) {
  const tp = t.produkt;
  const td = t.detail;
  /* popis a vlastnosti sú v dátach po slovensky — na /en ich skladáme
     zo šablóny pre daný rad, aby sa nemuseli duplikovať pri každom modeli */
  const popis =
    jazyk === "sk" ? p.desc : t.spolocne.radPopis[p.tier].replace("{rozmer}", p.dim);
  const vlastnosti = jazyk === "sk" ? p.features : t.spolocne.radVlastnosti[p.tier];
  const l = (h: string) => odkaz(h, jazyk);
  const [katalog, akvaria] = await Promise.all([nacitajSkrinky(), nacitajAkvaria()]);
  const cena = cenaEur(p);
  const otazky = otazkyPreLd(p, t, jazyk);

  return (
    <main
      className="sub pdetail"
      style={{ "--accent": ACCENT[p.tier] } as CSSProperties}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Product",
              name: radText(p.name, jazyk),
              description: popis,
              category: "Akvarijné skrinky",
              brand: { "@type": "Brand", name: "AQUAPRIME" },
              image: p.decors[0].images.map((src) => `https://aquaprime.sk${src}`),
              width: { "@type": "QuantitativeValue", value: p.w, unitCode: "CMT" },
              depth: { "@type": "QuantitativeValue", value: p.d, unitCode: "CMT" },
              height: { "@type": "QuantitativeValue", value: p.h, unitCode: "CMT" },
              ...(cena !== null && {
                offers: {
                  "@type": "Offer",
                  price: cena,
                  priceCurrency: "EUR",
                  availability: "https://schema.org/PreOrder",
                  url: `https://aquaprime.sk${l(`/skrinky/${p.slug}`)}`,
                },
              }),
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: otazky.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ]),
        }}
      />
      <section className="section pdetail__top">
        <div className="sub__head-glow" />
        <div className="wrap">
          <div data-reveal="fade">
            <Drobcek
              cesta={[{ nazov: tp.drobcek, href: l("/skrinky") }, { nazov: radText(p.name, jazyk) }]}
              jazyk={jazyk}
            />
          </div>
          <div className="pdetail__grid">
            {/* key: pri prechode na iný produkt sa galéria založí nanovo (dekor, fotka, LED) */}
            <ProductGallery key={p.slug} p={p} jazyk={jazyk} />
            <div
              className="pdetail__info"
              data-reveal="left"
              style={{ "--rd": "80ms" } as CSSProperties}
            >
              <span className="pdetail__coll">
                {radText(p.tierLabel, jazyk)} — {t.spolocne.radPoznamky[p.tier]}
              </span>
              <h1 className="pdetail__name">{radText(p.name, jazyk)}</h1>

              <NakupnyPanel key={p.slug} p={p} jazyk={jazyk} />

              <ul className="pdetail__info-riadky">
                {td.info.map(([nadpis, text], i) => (
                  <li key={nadpis}>
                    <span className="pdetail__info-ikona">{INFO_IKONY[i]}</span>
                    <span>
                      <b>{nadpis}</b> {text}
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="pdetail__features">
                {vlastnosti.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#parametre" className="pdetail__dalej">
                {td.parametreTitul} <span aria-hidden>↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <RozmeryRadu p={p} t={t} jazyk={jazyk} katalog={katalog} />
      <PorovnanieVyhotoveni p={p} t={t} jazyk={jazyk} katalog={katalog} />
      <PopisAParametre p={p} t={t} jazyk={jazyk} popis={popis} />
      <AkvariaNaSkrinku p={p} t={t} jazyk={jazyk} akvaria={akvaria} />
      <CasteOtazky p={p} t={t} jazyk={jazyk} />
    </main>
  );
}
