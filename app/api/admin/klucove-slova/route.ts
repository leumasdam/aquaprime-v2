// Kľúčové slová pre jednu skrinku (1. 12. 2026). Dva zdroje:
//  1. Google našepkávač (to, čo ľudia práve píšu do vyhľadávania na Slovensku),
//     obnovuje sa raz za deň. Nevraví, koľko ľudí frázu hľadá, len že ju hľadajú.
//  2. Search Console — skutočné dopyty, pri ktorých sa táto stránka ukázala.
//     Funguje až po odomknutí webu a pripojení service accountu.
// Cesta je za bránou administrácie (proxy.ts chráni celé /api/admin).

import { NextResponse } from "next/server";
import { nacitajSkrinku } from "../../../katalog/skrinky";
import { googleFetch, googleNakonfigurovany } from "../_lib/google";
import { normalizuj } from "../../../admin/katalog/seo";

export const dynamic = "force-dynamic";

/** frázy, ktoré pre predajcu nových skriniek nemajú zmysel */
const NEPATRI = /bazar|bazo[sš]|použit|second|predám|darujem|návod na výrobu|svojpomocne|diy|ikea/i;
/** české tvary — web je slovenský */
const CESKY = /[řůě]/i;

async function navrhy(dopyt: string): Promise<string[]> {
  const url =
    "https://suggestqueries.google.com/complete/search?client=firefox&hl=sk&gl=sk&ie=utf-8&oe=utf-8&q=" +
    encodeURIComponent(dopyt);
  try {
    // raz za deň stačí — našepkávač sa mení pomaly
    const r = await fetch(url, { next: { revalidate: 86400 } });
    if (!r.ok) return [];
    const data = (await r.json()) as [string, string[]];
    return Array.isArray(data?.[1]) ? data[1] : [];
  } catch {
    return [];
  }
}

const pred = (dni: number) => new Date(Date.now() - dni * 864e5).toISOString().slice(0, 10);

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  const p = slug ? await nacitajSkrinku(slug) : undefined;
  // nová, ešte neuložená skrinka: rozmer pošle formulár
  const q = new URL(request.url).searchParams;
  const w = p?.w ?? Number(q.get("w"));
  const d = p?.d ?? Number(q.get("d"));
  if (!w || !d) return NextResponse.json({ chyba: "Chýba rozmer skrinky." }, { status: 400 });

  const rozmer = `${w}x${d}`;
  const semienka = [
    "skrinka pod akvárium",
    "stolík pod akvárium",
    "podstavec pod akvárium",
    "akvarijná skrinka",
    `skrinka pod akvárium ${rozmer}`,
    `stolík pod akvárium ${rozmer}`,
    `skrinka pod akvárium ${w}`,
    `akvárium ${rozmer}`,
  ];
  const vysledky = await Promise.all(semienka.map(navrhy));

  // zlúčiť, vyhodiť nevhodné a duplicity (s diakritikou má prednosť)
  const videne = new Map<string, string>();
  for (const fraza of vysledky.flat()) {
    if (NEPATRI.test(fraza) || CESKY.test(fraza)) continue;
    const k = normalizuj(fraza);
    const uz = videne.get(k);
    if (!uz || (fraza !== k && uz === k)) videne.set(k, fraza);
  }
  const rozmerN = normalizuj(rozmer);
  const frazy = [...videne.entries()]
    .map(([k, fraza]) => ({ fraza, tento: k.includes(rozmerN) || k.includes(` ${w} `) || k.endsWith(` ${w}`) }))
    // najprv frázy s rozmerom tejto skrinky, potom všeobecné
    .sort((a, b) => Number(b.tento) - Number(a.tento) || a.fraza.length - b.fraza.length)
    .slice(0, 30);

  // Search Console — dopyty, pri ktorých sa ukázala táto stránka
  let gsc: { configured: boolean; riadky?: { dopyt: string; zobrazenia: number; kliky: number; pozicia: number }[]; chyba?: string } = {
    configured: googleNakonfigurovany(),
  };
  if (gsc.configured && p) {
    try {
      const site = process.env.GSC_SITE ?? "sc-domain:aquaprime.sk";
      const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
      const r = (await googleFetch(url, {
        startDate: pred(90),
        endDate: pred(1),
        dimensions: ["query"],
        dimensionFilterGroups: [
          { filters: [{ dimension: "page", operator: "contains", expression: `/skrinky/${p.slug}` }] },
        ],
        rowLimit: 15,
      })) as { rows?: { keys?: string[]; clicks?: number; impressions?: number; position?: number }[] };
      gsc.riadky = (r.rows ?? []).map((x) => ({
        dopyt: x.keys?.[0] ?? "",
        zobrazenia: x.impressions ?? 0,
        kliky: x.clicks ?? 0,
        pozicia: Math.round((x.position ?? 0) * 10) / 10,
      }));
    } catch (e) {
      gsc = { configured: true, chyba: e instanceof Error ? e.message : "Search Console neodpovedá." };
    }
  }

  return NextResponse.json({ frazy, gsc, aktualizovane: new Date().toISOString() });
}
