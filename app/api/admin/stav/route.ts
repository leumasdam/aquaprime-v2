// Stav webu pre administráciu — katalóg, zdravie, integrácie.
// Chráni sa v proxy.ts (admin brána), tu sa už len počíta.

import { NextResponse } from "next/server";
import { katalogStats, integracie, zdravieWebu } from "../../../admin-data";
import { nacitajSkrinky } from "../../../katalog/skrinky";
import { nacitajRealizacie } from "../../../katalog/realizacie";

export const dynamic = "force-dynamic";

export async function GET() {
  const katalog = await nacitajSkrinky();
  // nahratá fotka má adresu /foto/…, pôvodné ukážkové sú v /realizacie/galeria
  const realizacieVlastne = (await nacitajRealizacie()).some((p) => p.src.startsWith("/foto/"));
  return NextResponse.json({
    katalog: katalogStats(katalog),
    zdravie: zdravieWebu(katalog, realizacieVlastne),
    integracie: integracie(),
    generovane: new Date().toISOString(),
  });
}
