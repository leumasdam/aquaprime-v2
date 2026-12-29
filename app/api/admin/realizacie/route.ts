// Galéria realizácií — čítanie a uloženie z administrácie. Chráni ju admin
// brána v proxy.ts, ktorá sem pripíše meno prihláseného (x-aq-admin) ako
// autora do histórie.
//
// Na rozdiel od skriniek sa galéria ukladá celá naraz: klient nahrá viac
// fotiek, doplní texty, zmení poradie a uloží to jedným tlačidlom.
//
//   GET  → { polozky, odtlacok, ulozene, uloziskoPripravene }
//   POST → { akcia: "uloz", polozky, odtlacok } | { akcia: "obnov", verziaId }

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { odtlacok } from "../../../katalog/kontrola";
import { realizacieZUlozenych, TAG_REALIZACIE } from "../../../katalog/realizacie";
import {
  nacitajSMetou,
  nacitajVerziu,
  upravKolekciu,
  uloziskoPripravene,
  ZamietnutaZmena,
} from "../../../katalog/uloziste";
import { chybyRealizacii, normalizujRealizacie, type Project } from "../../../realizacie/projects";

export const dynamic = "force-dynamic";

function autor(request: Request): string {
  const h = request.headers.get("x-aq-admin");
  try {
    return h ? decodeURIComponent(h) : "Neznámy";
  } catch {
    return "Neznámy";
  }
}

export async function GET() {
  const ulozene = await nacitajSMetou<Project[]>("realizacie");
  const polozky = realizacieZUlozenych(ulozene?.data);
  return NextResponse.json({
    polozky,
    odtlacok: odtlacok(polozky),
    ulozene: ulozene ? { kedy: ulozene.kedy, kto: ulozene.kto } : null,
    uloziskoPripravene: uloziskoPripravene(),
  });
}

type Telo = { akcia: "uloz"; polozky: unknown[]; odtlacok: string | null } | { akcia: "obnov"; verziaId: string };

/** Čo sa zmenilo — veta do histórie verzií. */
function popisZmeny(stare: Project[], nove: Project[]): string {
  const boli = new Set(stare.map((p) => p.id));
  const su = new Set(nove.map((p) => p.id));
  const pridane = nove.filter((p) => !boli.has(p.id)).length;
  const zmazane = stare.filter((p) => !su.has(p.id)).length;
  const casti = [pridane ? `pridané fotky: ${pridane}` : "", zmazane ? `odstránené fotky: ${zmazane}` : ""].filter(Boolean);
  return `Realizácie: ${casti.join(", ") || "úprava textov alebo poradia"}`;
}

export async function POST(request: Request) {
  let telo: Telo;
  try {
    telo = (await request.json()) as Telo;
  } catch {
    return NextResponse.json({ ok: false, chyba: "Neplatná požiadavka." }, { status: 400 });
  }
  const platne =
    typeof telo === "object" &&
    telo !== null &&
    ((telo.akcia === "uloz" && Array.isArray(telo.polozky)) || (telo.akcia === "obnov" && typeof telo.verziaId === "string"));
  if (!platne) return NextResponse.json({ ok: false, chyba: "Neplatná požiadavka." }, { status: 400 });

  try {
    let obnovena: Project[] | null = null;
    if (telo.akcia === "obnov") {
      const verzia = await nacitajVerziu<Project[]>("realizacie", telo.verziaId);
      if (!verzia) throw new ZamietnutaZmena("Táto verzia sa v histórii nenašla.");
      obnovena = normalizujRealizacie(verzia);
    }

    const { data, zaznam } = await upravKolekciu<Project[]>(
      "realizacie",
      (aktualne) => {
        const stare = realizacieZUlozenych(aktualne);
        if (telo.akcia === "obnov") {
          const ch = chybyRealizacii(obnovena!);
          if (ch.length) throw new ZamietnutaZmena("Táto verzia neprešla kontrolou.", ch);
          return { data: obnovena!, poznamka: "Realizácie: obnovená staršia verzia" };
        }
        // odtlačok = stav, z ktorého editor vychádzal; iný znamená, že ho medzitým niekto zmenil
        if (telo.odtlacok && odtlacok(stare) !== telo.odtlacok)
          throw new ZamietnutaZmena(
            "Galériu medzitým upravil niekto iný. Obnovte editor, aby ste nepremazali jeho zmeny.",
            undefined,
            true,
          );
        const nove = normalizujRealizacie(telo.polozky);
        const ch = chybyRealizacii(nove);
        if (ch.length) throw new ZamietnutaZmena("Galéria sa nedá uložiť.", ch);
        return { data: nove, poznamka: popisZmeny(stare, nove) };
      },
      autor(request),
    );

    // expire: 0 — galéria sa má prekresliť hneď, nie až po uplynutí cache
    revalidateTag(TAG_REALIZACIE, { expire: 0 });
    return NextResponse.json({
      ok: true,
      poznamka: zaznam.poznamka,
      polozky: data,
      odtlacok: odtlacok(data),
      ulozene: { kedy: zaznam.kedy, kto: zaznam.kto },
      uloziskoPripravene: true,
    });
  } catch (e) {
    if (e instanceof ZamietnutaZmena) {
      return NextResponse.json(
        { ok: false, chyba: e.message, chyby: e.detail ?? [], konflikt: e.konflikt },
        { status: e.konflikt ? 409 : 422 },
      );
    }
    console.error("realizacie POST", e);
    return NextResponse.json(
      { ok: false, chyba: "Uloženie sa nepodarilo — úložisko neodpovedá. Skúste to znova." },
      { status: 503 },
    );
  }
}
