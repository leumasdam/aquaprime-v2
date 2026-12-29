/**
 * Realizácie, ako ich vidí web — z úložiska (po úprave v administrácii),
 * inak pôvodné zábery z kódu (app/realizacie/projects.ts). Rovnaký
 * mechanizmus ako pri katalógu, len s vlastnou značkou cache: uloženie
 * galérie tak neprekresľuje stránky skriniek.
 */

import { unstable_cache } from "next/cache";
import { chybyRealizacii, normalizujRealizacie, projects, type Project } from "../realizacie/projects";
import { nacitajUlozene } from "./uloziste";

export const TAG_REALIZACIE = "realizacie";

const NASADENIE = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "lokal";

/** Uložený zoznam, ak je v poriadku; inak pôvodné zábery z kódu. */
export function realizacieZUlozenych(ulozene: unknown): Project[] {
  if (!ulozene) return projects;
  const zoznam = normalizujRealizacie(ulozene);
  return chybyRealizacii(zoznam).length ? projects : zoznam;
}

export const nacitajRealizacie = unstable_cache(
  async (): Promise<Project[]> => realizacieZUlozenych(await nacitajUlozene<Project[]>("realizacie")),
  ["katalog-realizacie", NASADENIE],
  { tags: [TAG_REALIZACIE] },
);
