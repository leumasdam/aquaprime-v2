"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import type { Chyba } from "../../katalog/kontrola";
import { DLZKY, KATEGORIE_FOTIEK, REALIZACIE_LIMIT, type Category, type Project } from "../../realizacie/projects";
import HistoriaVerzii from "./HistoriaVerzii";
import { nacitajRealizacie, nahrajFotku, posliRealizacie, type StavRealizacii } from "./api";
import "./katalog.css";

type Nahravanie = { id: string; nazov: string; chyba?: string };

/** označenie novej fotky — krátke, náhodné, bez významu pre klienta */
const noveId = () => `f-${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;

const sklonuj = (n: number) => (n === 1 ? "fotka" : n >= 2 && n <= 4 ? "fotky" : "fotiek");

/**
 * Galéria na stránke Realizácie. Klient si sem nahráva fotky od zákazníkov:
 * vyberie ich viac naraz, zaradí do kategórie, prípadne dopíše názov a popis,
 * zoradí a uloží všetko jedným tlačidlom. Nové fotky sa radia na začiatok,
 * lebo na webe majú byť vidieť ako prvé.
 */
export default function EditorRealizacii() {
  const [stav, setStav] = useState<StavRealizacii | null>(null);
  const [draft, setDraft] = useState<Project[]>([]);
  const [chyba, setChyba] = useState("");
  const [serverChyba, setServerChyba] = useState<{ sprava: string; chyby: Chyba[]; konflikt: boolean } | null>(null);
  const [nahravane, setNahravane] = useState<Nahravanie[]>([]);
  const [nadZonou, setNadZonou] = useState(false);
  const [uklada, setUklada] = useState(false);
  const [sprava, setSprava] = useState("");
  const [zmazana, setZmazana] = useState<{ polozka: Project; index: number } | null>(null);
  const [historia, setHistoria] = useState(false);
  const vstup = useRef<HTMLInputElement>(null);
  // posledný známy zoznam — nahrávanie beží dlhšie a medzitým sa môže zmeniť
  const aktualne = useRef(draft);
  aktualne.current = draft;

  const prijmi = useCallback((s: StavRealizacii) => {
    setStav(s);
    setDraft(s.polozky);
    setZmazana(null);
    setServerChyba(null);
  }, []);

  const obnov = useCallback(() => {
    setChyba("");
    nacitajRealizacie()
      .then(prijmi)
      .catch((e) =>
        setChyba(
          e instanceof Error && e.message === "odhlaseny"
            ? "Prihlásenie vypršalo. Obnovte stránku a prihláste sa znova."
            : "Galériu sa nepodarilo načítať.",
        ),
      );
  }, [prijmi]);
  useEffect(obnov, [obnov]);

  useEffect(() => {
    if (!sprava) return;
    const t = window.setTimeout(() => setSprava(""), 6000);
    return () => window.clearTimeout(t);
  }, [sprava]);
  useEffect(() => {
    if (!zmazana) return;
    const t = window.setTimeout(() => setZmazana(null), 9000);
    return () => window.clearTimeout(t);
  }, [zmazana]);

  const ulozeneId = useMemo(() => new Set(stav?.polozky.map((p) => p.id) ?? []), [stav]);
  const zmenene = useMemo(() => Boolean(stav) && JSON.stringify(draft) !== JSON.stringify(stav!.polozky), [draft, stav]);

  useEffect(() => {
    if (!zmenene) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [zmenene]);

  const nastav = (zoznam: Project[]) => {
    aktualne.current = zoznam;
    setDraft(zoznam);
    setServerChyba(null);
  };
  const zmen = (id: string, z: Partial<Project>) => nastav(aktualne.current.map((p) => (p.id === id ? { ...p, ...z } : p)));
  const presun = (z: number, na: number) => {
    const zoznam = [...aktualne.current];
    if (na < 0 || na >= zoznam.length || z === na) return;
    const [x] = zoznam.splice(z, 1);
    zoznam.splice(na, 0, x);
    nastav(zoznam);
  };
  const zmaz = (index: number) => {
    setZmazana({ polozka: aktualne.current[index], index });
    nastav(aktualne.current.filter((_, i) => i !== index));
  };
  const vratZmazanu = () => {
    if (!zmazana) return;
    const zoznam = [...aktualne.current];
    zoznam.splice(Math.min(zmazana.index, zoznam.length), 0, zmazana.polozka);
    nastav(zoznam);
    setZmazana(null);
  };

  const nahraj = async (subory: FileList | File[]) => {
    const zoznam = [...subory].filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    if (!zoznam.length) return;
    const polozky = zoznam.map((f) => ({ id: crypto.randomUUID(), nazov: f.name }));
    setNahravane((n) => [...n, ...polozky]);

    // po jednej a na začiatok zoznamu — poradie nových fotiek sedí s poradím výberu
    let vlozene = 0;
    for (let i = 0; i < zoznam.length; i++) {
      const id = polozky[i].id;
      try {
        const src = await nahrajFotku(zoznam[i]);
        const nove = [...aktualne.current];
        nove.splice(vlozene, 0, { id: noveId(), src, category: KATEGORIE_FOTIEK[0], title: "", detail: "", review: "", alt: "" });
        vlozene++;
        nastav(nove);
        setNahravane((n) => n.filter((x) => x.id !== id));
      } catch (e) {
        const text = e instanceof Error ? (e.message === "odhlaseny" ? "Prihlásenie vypršalo. Obnovte stránku." : e.message) : "Nahratie zlyhalo.";
        setNahravane((n) => n.map((x) => (x.id === id ? { ...x, chyba: text } : x)));
      }
    }
  };

  const pustenie = (e: DragEvent) => {
    e.preventDefault();
    setNadZonou(false);
    if (e.dataTransfer.files?.length) void nahraj(e.dataTransfer.files);
  };

  const uloz = async () => {
    if (!stav) return;
    setUklada(true);
    setServerChyba(null);
    const r = await posliRealizacie({ akcia: "uloz", polozky: draft, odtlacok: stav.odtlacok });
    setUklada(false);
    if (!r.ok) {
      setServerChyba({ sprava: r.chyba, chyby: r.chyby ?? [], konflikt: Boolean(r.konflikt) });
      return;
    }
    prijmi(r);
    setSprava("Uložené. Na stránke Realizácie sa zmena prejaví do pár sekúnd.");
  };

  if (chyba)
    return (
      <section className="ad-section">
        <div className="ad-banner is-warn">
          {chyba}{" "}
          <button type="button" className="kt-odkaz" onClick={obnov}>
            Skúsiť znova
          </button>
        </div>
      </section>
    );
  if (!stav) return <p className="ad-muted">Načítavam…</p>;

  if (historia)
    return (
      <HistoriaVerzii
        kolekcia="realizacie"
        spat="← Realizácie"
        celok="galériu realizácií"
        onUlozene={() => undefined}
        onSpat={() => setHistoria(false)}
        obnov={async (verziaId) => {
          const r = await posliRealizacie({ akcia: "obnov", verziaId });
          if (!r.ok) return r.chyba;
          prijmi(r);
          setHistoria(false);
          setSprava("Galéria je vrátená do staršej verzie.");
          return null;
        }}
      />
    );

  const nahrava = nahravane.some((n) => !n.chyba);
  const nove = draft.filter((p) => !ulozeneId.has(p.id)).length;
  const plna = draft.length >= REALIZACIE_LIMIT;

  return (
    <section className="ad-section kt-real">
      <header className="ad-head">
        <h1>Realizácie</h1>
        <p>
          Fotky v galérii na stránke Realizácie. Nahrajte fotky od zákazníkov, vyberte im kategóriu a uložte. Názov
          a popis sú nepovinné, bez nich sa na webe ukáže len fotka s kategóriou.
        </p>
      </header>

      {!stav.uloziskoPripravene && (
        <div className="ad-banner is-warn">Úložisko nie je nastavené, zmeny sa nedajú uložiť. Chýba premenná BLOB_READ_WRITE_TOKEN.</div>
      )}
      {serverChyba && (
        <div className="ad-banner is-warn" role="alert">
          <b>{serverChyba.sprava}</b>
          {serverChyba.chyby.length > 0 && (
            <ul className="kt-chyby">
              {serverChyba.chyby.map((c, i) => (
                <li key={i}>{c.sprava}</li>
              ))}
            </ul>
          )}
          {serverChyba.konflikt && (
            <button type="button" className="ad-btn ad-btn--ghost" onClick={obnov}>
              Obnoviť editor
            </button>
          )}
        </div>
      )}

      <div className="kt-suhrn">
        <span>
          <b>{draft.length}</b> {sklonuj(draft.length)} v galérii
        </span>
        {nove > 0 && (
          <span>
            <b>{nove}</b> {nove === 1 ? "nová, zatiaľ neuložená" : "nové, zatiaľ neuložené"}
          </span>
        )}
        <span className="kt-suhrn__ulozene">
          {stav.ulozene ? `Naposledy uložil ${stav.ulozene.kto}` : "Zatiaľ bez úprav — na webe sú pôvodné ukážkové fotky"}
        </span>
      </div>

      <div
        className={`kt-real__zona${nadZonou ? " is-nad" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setNadZonou(true);
        }}
        onDragLeave={() => setNadZonou(false)}
        onDrop={pustenie}
      >
        <button type="button" onClick={() => vstup.current?.click()} disabled={plna}>
          <span aria-hidden>+</span>
          Pridať fotky
          <small>{plna ? `Galéria je plná (${REALIZACIE_LIMIT} fotiek).` : "Môžete vybrať viac naraz alebo ich sem pretiahnuť."}</small>
        </button>
        <input
          ref={vstup}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files) void nahraj(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {nahravane.length > 0 && (
        <ul className="kt-real__nahravane">
          {nahravane.map((n) => (
            <li key={n.id} className={n.chyba ? "is-chyba" : ""}>
              {n.chyba ? (
                <>
                  <span>
                    <b>{n.nazov}</b> sa nepodarilo nahrať. {n.chyba}
                  </span>
                  <button type="button" className="kt-odkaz" onClick={() => setNahravane((x) => x.filter((y) => y.id !== n.id))}>
                    Zavrieť
                  </button>
                </>
              ) : (
                <>
                  <i className="kt-toc" aria-hidden />
                  <span>Nahrávam {n.nazov}…</span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <ol className="kt-real__zoznam">
        {draft.map((p, i) => (
          <li key={p.id} className={`kt-real__kus${ulozeneId.has(p.id) ? "" : " is-nova"}`}>
            <div className="kt-real__foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt="" loading="lazy" />
              <span className="kt-real__cislo">{i + 1}</span>
              {!ulozeneId.has(p.id) && <span className="kt-real__nova">Nová</span>}
            </div>

            <div className="kt-real__polia">
              <label className="kt-pole">
                <span>Názov</span>
                <input
                  className="kt-vstup"
                  value={p.title}
                  maxLength={DLZKY.title}
                  placeholder="napr. Biela skrinka 120 cm v obývačke"
                  onChange={(e) => zmen(p.id, { title: e.target.value })}
                />
              </label>
              <label className="kt-pole">
                <span>Kategória</span>
                <select className="kt-vstup" value={p.category} onChange={(e) => zmen(p.id, { category: e.target.value as Category })}>
                  {KATEGORIE_FOTIEK.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </label>
              <label className="kt-pole">
                <span>Riadok nad názvom</span>
                <input
                  className="kt-vstup"
                  value={p.detail}
                  maxLength={DLZKY.detail}
                  placeholder="napr. Dub Sonoma / rastlinné akvárium"
                  onChange={(e) => zmen(p.id, { detail: e.target.value })}
                />
              </label>
              <label className="kt-pole kt-real__popis">
                <span>Popis</span>
                <input
                  className="kt-vstup"
                  value={p.review}
                  maxLength={DLZKY.review}
                  placeholder="Jedna veta o tom, čo je na fotke"
                  onChange={(e) => zmen(p.id, { review: e.target.value })}
                />
              </label>
            </div>

            <div className="kt-real__akcie">
              <button type="button" onClick={() => presun(i, i - 1)} disabled={i === 0} aria-label="Posunúť vyššie" title="Posunúť vyššie">
                ↑
              </button>
              <button
                type="button"
                onClick={() => presun(i, i + 1)}
                disabled={i === draft.length - 1}
                aria-label="Posunúť nižšie"
                title="Posunúť nižšie"
              >
                ↓
              </button>
              <button type="button" onClick={() => presun(i, 0)} disabled={i === 0} aria-label="Dať na začiatok" title="Dať na začiatok">
                ⤒
              </button>
              <button type="button" className="kt-real__zmaz" onClick={() => zmaz(i)} aria-label="Odstrániť fotku" title="Odstrániť fotku">
                ×
              </button>
            </div>
          </li>
        ))}
      </ol>
      {draft.length === 0 && <p className="ad-muted kt-prazdne">Galéria je prázdna. Pridajte aspoň jednu fotku, inak sa nedá uložiť.</p>}
      <p className="kt-pozn kt-real__pozn">
        Náhľad je orezaný rovnako ako karta na webe. Po kliknutí na kartu sa návštevníkovi otvorí celá fotka. Poradie
        tu je poradie na webe.
      </p>

      <div className="kt-lista">
        <div className="kt-lista__stav">
          {zmenene ? (
            <span>Neuložené zmeny</span>
          ) : (
            <span className="ad-muted">{stav.ulozene ? `Naposledy uložil ${stav.ulozene.kto}` : "Bez zmien"}</span>
          )}
        </div>
        <div className="kt-lista__akcie">
          <button
            type="button"
            className="kt-odkaz"
            onClick={() => setHistoria(true)}
            disabled={zmenene || uklada || nahrava}
            title={zmenene ? "Najprv uložte alebo zahoďte zmeny" : undefined}
          >
            História
          </button>
          <a className="kt-odkaz" href="/realizacie#galeria" target="_blank" rel="noreferrer">
            Zobraziť na webe ↗
          </a>
          <button type="button" className="ad-btn ad-btn--ghost" disabled={!zmenene || uklada || nahrava} onClick={() => prijmi(stav)}>
            Zahodiť zmeny
          </button>
          <button
            type="button"
            className="ad-btn"
            disabled={!zmenene || uklada || nahrava || draft.length === 0 || !stav.uloziskoPripravene}
            onClick={uloz}
          >
            {uklada ? "Ukladám…" : nahrava ? "Nahrávam fotky…" : "Uložiť"}
          </button>
        </div>
      </div>

      {(sprava || zmazana) && (
        <div className="kt-toast" role="status">
          {zmazana ? (
            <>
              Fotka je odstránená.{" "}
              <button type="button" className="kt-real__vrat" onClick={vratZmazanu}>
                Vrátiť späť
              </button>
            </>
          ) : (
            sprava
          )}
          <button
            type="button"
            onClick={() => {
              setSprava("");
              setZmazana(null);
            }}
            aria-label="Zavrieť"
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}
