import Image from "next/image";
import Link from "next/link";
import { cenaEur, cenaLedEur, type Product, type Tier } from "../products";
import { dvierkaPreSirku } from "../cabinet-construction";
import { cenaText, dekorNazov, odkaz, podorysText, radText, type Jazyk } from "../jazyk";
import type { Slovnik } from "../preklady";
import type { Aquarium } from "../aquariums";
import { akvariumNazov } from "../aquariums-en";
import DoKosika from "../DoKosika";

/*
 * Sekcie pod hlavnou časťou detailu skrinky (1. 12. 2026, smer „B" z náhľadov):
 * iné rozmery radu, porovnanie vyhotovení, popis s parametrami a nákresom,
 * akváriá, ktoré na skrinku sadnú, a časté otázky. Všetko sa skladá
 * z katalógu, nič sa tu nepíše ručne pre jednotlivé skrinky. Vlastné texty,
 * parametre a otázky dopisuje majiteľ v administrácii (Product.texty …).
 */

type Spolocne = { p: Product; t: Slovnik; jazyk: Jazyk };

const PORADIE: Tier[] = ["basic", "standard", "premium"];

const eurText = (n: number, jazyk: Jazyk) =>
  `${n.toLocaleString(jazyk === "en" ? "en-GB" : "sk-SK")} €`;

function dekoryText(n: number, jazyk: Jazyk) {
  if (jazyk === "en") return `${n} ${n === 1 ? "decor" : "decors"}`;
  return `${n} ${n === 1 ? "dekor" : n < 5 ? "dekory" : "dekorov"}`;
}

/** Malá čiarová skrinka v správnom pomere strán — v páse rozmerov a v porovnaní. */
export function SkrinkaIkona({ tier, w, h, mierka = 0.26 }: { tier: Tier; w: number; h: number; mierka?: number }) {
  const sw = w * mierka;
  const sh = h * mierka;
  const W = 200 * mierka + 4;
  const H = 80 * mierka + 4;
  const x = (W - sw) / 2;
  const y = H - sh - 1;
  const n = dvierkaPreSirku(w);
  const doska = Math.max(1.6, sh * 0.08);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sikona" aria-hidden>
      <rect x={x - 0.6} y={y} width={sw + 1.2} height={doska} className="sikona__doska" />
      {tier === "basic" ? (
        <>
          <path
            d={`M${x + 0.8} ${y + doska}V${y + sh}M${x + sw - 0.8} ${y + doska}V${y + sh}M${x + 0.8} ${y + sh - 1.2}H${x + sw - 0.8}`}
            className="sikona__ram"
          />
        </>
      ) : (
        <>
          <rect x={x} y={y + doska} width={sw} height={sh - doska} className="sikona__telo" />
          {Array.from({ length: n - 1 }, (_, i) => {
            const dx = x + (sw / n) * (i + 1);
            return <path key={i} d={`M${dx} ${y + doska + 1}V${y + sh - 1}`} className="sikona__dvere" />;
          })}
        </>
      )}
    </svg>
  );
}

/* ---------------- iné rozmery v rade ---------------- */

export function RozmeryRadu({ p, t, jazyk, katalog }: Spolocne & { katalog: Product[] }) {
  const td = t.detail;
  const rad = katalog
    .filter((x) => x.tier === p.tier)
    .sort((a, b) => a.w - b.w || a.d - b.d || a.h - b.h);
  if (rad.length < 2) return null;
  const nazovRadu = radText(p.tierLabel, jazyk);
  return (
    <section className="dsek dsek--rozmery">
      <div className="wrap">
        <h2 className="dsek__titul dsek__titul--male">{td.rozmeryTitul.replace("{rad}", nazovRadu)}</h2>
        <nav className="rozmery" aria-label={td.rozmeryAria.replace("{rad}", nazovRadu)}>
          {rad.map((x) => {
            const tu = x.slug === p.slug;
            return (
              <Link
                key={x.slug}
                href={odkaz(`/skrinky/${x.slug}`, jazyk)}
                className={`rozmer${tu ? " is-on" : ""}`}
                aria-current={tu ? "page" : undefined}
                scroll={false}
              >
                <SkrinkaIkona tier={x.tier} w={x.w} h={x.h} />
                <span className="rozmer__dim">
                  {x.w} × {x.d} × {x.h}
                </span>
                <span className="rozmer__cena">{cenaText(x.price, jazyk)}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

/* ---------------- porovnanie vyhotovení ---------------- */

const Ano = () => (
  <svg viewBox="0 0 16 16" className="porov__ano" aria-hidden>
    <path d="M3.5 8.4l3 3 6-6.6" />
  </svg>
);
const Nie = ({ text }: { text: string }) => (
  <span className="porov__nie">
    <span aria-hidden>–</span>
    <span className="sr-only">{text}</span>
  </span>
);

export function PorovnanieVyhotoveni({ p, t, jazyk, katalog }: Spolocne & { katalog: Product[] }) {
  const td = t.detail;
  const najdi = (tier: Tier) =>
    tier === p.tier
      ? p
      : (katalog.find((x) => x.tier === tier && x.w === p.w && x.d === p.d && x.h === p.h) ??
        katalog.find((x) => x.tier === tier && x.w === p.w && x.d === p.d));
  const stlpce = PORADIE.map((tier) => ({ tier, x: najdi(tier) }));
  if (stlpce.filter((s) => s.x).length < 2) return null;

  const n = dvierkaPreSirku(p.w);
  const nie = jazyk === "en" ? "no" : "nie";
  const ma = (tier: Tier, od: Tier) => PORADIE.indexOf(tier) >= PORADIE.indexOf(od);

  const riadky: { nazov: string; bunka: (tier: Tier, x: Product) => React.ReactNode }[] = [
    { nazov: td.riadky.ram, bunka: () => <Ano /> },
    { nazov: td.riadky.doska, bunka: () => <Ano /> },
    { nazov: td.riadky.bocnice, bunka: (tier) => (ma(tier, "standard") ? <Ano /> : <Nie text={nie} />) },
    {
      nazov: td.riadky.dvierka,
      bunka: (tier) =>
        ma(tier, "standard") ? td.dvierkaHodnota.replace("{n}", String(n)) : <Nie text={nie} />,
    },
    { nazov: td.riadky.dno, bunka: (tier) => (ma(tier, "premium") ? <Ano /> : <Nie text={nie} />) },
    {
      nazov: td.riadky.led,
      bunka: (_tier, x) => {
        const led = cenaLedEur(x);
        const zaklad = cenaEur(x);
        return led !== null && zaklad !== null ? `+${eurText(led - zaklad, jazyk)}` : <Nie text={nie} />;
      },
    },
    { nazov: td.riadky.nozicky, bunka: () => td.naZelanie },
    { nazov: td.riadky.dekory, bunka: (_tier, x) => dekoryText(x.decors.length, jazyk) },
  ];

  return (
    <section className="dsek">
      <div className="wrap">
        <h2 className="dsek__titul">{td.porovnanieTitul}</h2>
        <p className="dsek__lead">{td.porovnanieLead.replace("{rozmer}", p.dim)}</p>
        <div className="porov__rolovanie">
          <table className="porov">
            <thead>
              <tr>
                <td className="porov__roh" />
                {stlpce.map(({ tier, x }) => (
                  <th key={tier} scope="col" className={tier === p.tier ? "is-on" : undefined}>
                    <SkrinkaIkona tier={tier} w={p.w} h={p.h} mierka={0.5} />
                    <span className="porov__rad">{radText(x?.tierLabel ?? tier.toUpperCase(), jazyk)}</span>
                    <span className="porov__pozn">{t.spolocne.radPoznamky[tier]}</span>
                    {x && x.dim !== p.dim && <span className="porov__pozn porov__pozn--iny">{x.dim}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="porov__cena">
                <th scope="row">{td.riadky.cena}</th>
                {stlpce.map(({ tier, x }) => (
                  <td key={tier} className={tier === p.tier ? "is-on" : undefined}>
                    {x ? cenaText(x.price, jazyk) : <Nie text={nie} />}
                  </td>
                ))}
              </tr>
              {riadky.map((r) => (
                <tr key={r.nazov}>
                  <th scope="row">{r.nazov}</th>
                  {stlpce.map(({ tier, x }) => (
                    <td key={tier} className={tier === p.tier ? "is-on" : undefined}>
                      {x ? r.bunka(tier, x) : <Nie text={nie} />}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="porov__akcie">
                <td />
                {stlpce.map(({ tier, x }) => (
                  <td key={tier} className={tier === p.tier ? "is-on" : undefined}>
                    {!x ? (
                      <span className="porov__nevyraba">{td.nevyraba}</span>
                    ) : x.slug === p.slug ? (
                      <span className="porov__tu">{td.praveTu}</span>
                    ) : (
                      <Link href={odkaz(`/skrinky/${x.slug}`, jazyk)} className="btn-outline porov__btn">
                        {td.zobrazit} <span aria-hidden>→</span>
                      </Link>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---------------- popis, parametre a nákres ---------------- */

/** Nákres spredu a z boku v mierke, s kótami — počet dvierok podľa šírky. */
function Nakres({ p, t }: { p: Product; t: Slovnik }) {
  const td = t.detail;
  const s = Math.min(380 / (p.w + p.d), 190 / p.h);
  const fw = p.w * s;
  const fd = p.d * s;
  const fh = p.h * s;
  const x0 = 34;
  const y0 = 24;
  const bx = x0 + fw + 56;
  const W = bx + fd + 12;
  const H = y0 + fh + 46;
  const n = dvierkaPreSirku(p.w);
  const doska = Math.max(4, fh * 0.06);
  const basic = p.tier === "basic";
  const kota = (x1: number, y1: number, x2: number, y2: number, text: string, zvislo = false) => (
    <g className="nakres__kota">
      <path d={`M${x1} ${y1}L${x2} ${y2}`} />
      {zvislo ? (
        <path d={`M${x1 - 4} ${y1}H${x1 + 4}M${x2 - 4} ${y2}H${x2 + 4}`} />
      ) : (
        <path d={`M${x1} ${y1 - 4}V${y1 + 4}M${x2} ${y2 - 4}V${y2 + 4}`} />
      )}
      <text
        x={zvislo ? x1 - 8 : (x1 + x2) / 2}
        y={zvislo ? (y1 + y2) / 2 : y1 + 16}
        textAnchor="middle"
        transform={zvislo ? `rotate(-90 ${x1 - 8} ${(y1 + y2) / 2})` : undefined}
      >
        {text}
      </text>
    </g>
  );
  const telo = (x: number, sirka: number, delenie: number) => (
    <>
      <rect x={x - 2} y={y0} width={sirka + 4} height={doska} className="nakres__doska" />
      {basic ? (
        <path
          className="nakres__ram"
          d={`M${x + 2} ${y0 + doska}V${y0 + fh}M${x + sirka - 2} ${y0 + doska}V${y0 + fh}M${x + 2} ${y0 + fh - 3}H${x + sirka - 2}`}
        />
      ) : (
        <>
          <rect x={x} y={y0 + doska} width={sirka} height={fh - doska} className="nakres__telo" />
          {Array.from({ length: delenie - 1 }, (_, i) => {
            const dx = x + (sirka / delenie) * (i + 1);
            return <path key={i} d={`M${dx} ${y0 + doska + 3}V${y0 + fh - 3}`} className="nakres__dvere" />;
          })}
        </>
      )}
    </>
  );
  return (
    <figure className="nakres">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${td.nakresAria}: ${p.dim}`}>
        {telo(x0, fw, n)}
        {telo(bx, fd, 1)}
        {kota(x0, y0 + fh + 14, x0 + fw, y0 + fh + 14, `${p.w} cm`)}
        {kota(bx, y0 + fh + 14, bx + fd, y0 + fh + 14, `${p.d} cm`)}
        {kota(x0 - 14, y0, x0 - 14, y0 + fh, `${p.h} cm`, true)}
        <text x={x0} y={12} className="nakres__popis">{td.nakresPredok}</text>
        <text x={bx} y={12} className="nakres__popis">{td.nakresBok}</text>
      </svg>
    </figure>
  );
}

export function PopisAParametre({ p, t, jazyk, popis }: Spolocne & { popis: string }) {
  const tp = t.produkt;
  const td = t.detail;
  const sLed = cenaLedEur(p);
  const zaklad = cenaEur(p);
  const n = dvierkaPreSirku(p.w);
  const riadky: [string, string][] = [
    [tp.rozmer, p.dim],
    [tp.podorys, podorysText(p.aquarium, jazyk)],
    ...(p.vol ? ([[td.param.objem, p.vol]] as [string, string][]) : []),
    [tp.vyhotovenie, t.spolocne.radPoznamky[p.tier]],
    [tp.ram, tp.ramHodnota],
    [td.param.oplastenie, td.oplastenie[p.tier]],
    [td.param.dvierka, p.tier === "basic" ? td.dvierkaBasic : td.dvierkaHodnota.replace("{n}", String(n))],
    ...(sLed !== null && zaklad !== null
      ? ([[td.param.led, `${td.naZelanie}, +${eurText(sLed - zaklad, jazyk)}`]] as [string, string][])
      : []),
    [tp.nozicky, tp.nozickyHodnota],
    [td.param.dekory, p.decors.map((d) => dekorNazov(d.name, jazyk)).join(", ")],
    [td.param.vyroba, td.vyrobaHodnota],
    // doplnkové parametre od majiteľa z administrácie (len slovenská verzia)
    ...(jazyk === "sk" ? (p.parametre ?? []).map((r) => [r.nazov, r.hodnota] as [string, string]) : []),
  ];
  const texty = jazyk === "sk" ? (p.texty ?? []) : [];
  return (
    <section className="dsek" id="parametre">
      <div className="wrap">
        <h2 className="dsek__titul">{td.parametreTitul}</h2>
        <div className="parametre">
          <div className="parametre__text">
            {popis
              .split(/\n{2,}/)
              .map((odsek) => odsek.trim())
              .filter(Boolean)
              .map((odsek, i) => (
                <p key={i}>{odsek}</p>
              ))}
            {texty.map((b, i) => (
              <div className="parametre__blok" key={i}>
                {b.nadpis && <h3>{b.nadpis}</h3>}
                {b.text
                  .split(/\n{2,}/)
                  .map((odsek) => odsek.trim())
                  .filter(Boolean)
                  .map((odsek, k) => (
                    <p key={k}>{odsek}</p>
                  ))}
              </div>
            ))}
            <Nakres p={p} t={t} />
          </div>
          <dl className="parametre__tab">
            {riadky.map(([k, v], i) => (
              <div key={`${k}-${i}`}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------------- akváriá na skrinku ---------------- */

export function AkvariaNaSkrinku({ p, t, jazyk, akvaria }: Spolocne & { akvaria: Aquarium[] }) {
  const td = t.detail;
  const vhodne = akvaria
    .filter((a) => a.w <= p.w && a.d <= p.d)
    .sort(
      (a, b) =>
        Number(b.w === p.w && b.d === p.d) - Number(a.w === p.w && a.d === p.d) ||
        b.w - a.w ||
        b.d - a.d ||
        b.liters - a.liters
    )
    .slice(0, 3);
  if (!vhodne.length) return null;
  const podorys = `${p.w} × ${p.d} cm`;
  return (
    <section className="dsek">
      <div className="wrap">
        <div className="dsek__hlava">
          <div>
            <h2 className="dsek__titul">{td.akvariaTitul}</h2>
            <p className="dsek__lead">{td.akvariaLead.replace("{podorys}", podorys)}</p>
          </div>
          <Link href={odkaz("/akvaria", jazyk)} className="dsek__vsetky">
            {td.vsetkyAkvaria} <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="akvnas">
          {vhodne.map((a) => {
            const nazov = akvariumNazov(a, jazyk);
            const presne = a.w === p.w && a.d === p.d;
            return (
              <article className="akvnas__karta" key={a.slug}>
                <Link href={odkaz(`/akvaria/${a.slug}`, jazyk)} className="akvnas__foto">
                  <Image src={a.cover} alt={nazov} fill sizes="(max-width: 820px) 90vw, 380px" />
                  <span className={`akvnas__stitok${presne ? " is-presne" : ""}`}>
                    {presne ? td.akvariaPresne : td.akvariaMensie}
                  </span>
                </Link>
                <div className="akvnas__info">
                  <Link href={odkaz(`/akvaria/${a.slug}`, jazyk)} className="akvnas__nazov">
                    {nazov} cm
                  </Link>
                  <span className="akvnas__meta">
                    {a.vol} · {td.sklo.replace("{mm}", String(a.glass[0].mm))}
                  </span>
                  <div className="akvnas__spodok">
                    <b>{a.priceLabel}</b>
                    <DoKosika
                      variant="tiche"
                      popis={td.pridatKSkrinke}
                      jazyk={jazyk}
                      polozka={{
                        id: `akvarium-${a.slug}-${a.glass[0].mm}`,
                        druh: "akvarium",
                        slug: a.slug,
                        nazov: `${nazov} cm`,
                        variant: `${a.vol} · ${td.sklo.replace("{mm}", String(a.glass[0].mm))}`,
                        cena: a.priceValue,
                        obrazok: a.cover,
                      }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- časté otázky ---------------- */

export function CasteOtazky({ p, t, jazyk }: Spolocne) {
  const td = t.detail;
  const vsetky = otazkyPreLd(p, t, jazyk);
  return (
    <section className="dsek">
      <div className="wrap otazky">
        <h2 className="dsek__titul">{td.otazkyTitul}</h2>
        <div className="otazky__zoznam">
          {vsetky.map(([q, a]) => (
            <details key={q} className="otazka">
              <summary>
                {q}
                <span className="otazka__plus" aria-hidden />
              </summary>
              {a
                .split(/\n{2,}/)
                .filter(Boolean)
                .map((odsek, i) => (
                  <p key={i}>{odsek}</p>
                ))}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Otázky na detaile aj pre vyhľadávače (FAQPage). Vlastné otázky od
 * majiteľa z administrácie idú pred všeobecné.
 */
export function otazkyPreLd(p: Product, t: Slovnik, jazyk: Jazyk): [string, string][] {
  const podorys = `${p.w} × ${p.d} cm`;
  const vlastne: [string, string][] =
    jazyk === "sk" ? (p.otazky ?? []).map((o) => [o.otazka, o.odpoved]) : [];
  return [...vlastne, ...t.detail.otazky.map(([q, a]) => [q, a.replace("{podorys}", podorys)] as [string, string])];
}
