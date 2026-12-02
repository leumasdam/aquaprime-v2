// Produktový katalóg AQUAPRIME — generované z podkladov klienta
// („Skrinky pod akvária": 3 rady × rozmery × dekory; fotky public/img/products)
// Objem = orientačný pri výške hladiny ~50 cm. Ceny zatiaľ na dopyt.

/** Fotka nahratá v administrácii (z úložiska) — reálna fotografia, ktorá má
 *  vyplniť celú plochu; rendery z kódu sú packshoty na bielom. */
export const jeNahrataFotka = (src: string | undefined) => Boolean(src && src.startsWith("/foto/"));

export type Decor = {
  id: string;
  name: string;
  /** vizuál dekoru: "#hex" = lak, "/cesta" = textúra z fotky; 2 položky = kombinácia (delený swatch) */
  swatch: string[];
  images: string[];
  /** vizualizácie s LED podsvietením — teplé (zlta) a modré (modra) */
  led?: { zlta?: string[]; modra?: string[] };
  /** fotky nie sú z tohto konkrétneho produktu */
  inherited?: boolean;
  /**
   * Čo presne sa na fotke líši:
   *  "rozmer"  — ten istý rad aj dekor, len iná dĺžka (fotka je použiteľná)
   *  "rad"     — dekor máme nafotený len na inom rade (toto treba dofotiť)
   *  "dvierka" — dekor máme nafotený len v inom počte dvierok (pod 120 cm
   *              má skrinka 2 dvierka, od 120 cm 3) — toto treba dofotiť
   */
  illuFrom?: "rozmer" | "rad" | "dvierka" | "schema";
  /** rozmer, ktorý je na fotke — dopĺňa sa pri illuFrom: "rozmer" */
  illuSize?: string;
  /** počet dvierok na fotke — dopĺňa sa pri illuFrom: "dvierka" */
  illuDvierka?: number;
  /**
   * Indexy záberov, ktoré sú z iného radu či rozmeru. Keď je vyplnené,
   * štítok „ilustračné" patrí len týmto fotkám — dekor môže mať pár
   * vlastných a zvyšok prevzatý.
   */
  illuIdx?: number[];
  /**
   * Dekor je v ponuke radu, ale pri tomto rozmere ho ešte nemáme nafotený.
   * `images` je vtedy prázdne, vzorka v ponuke zošedne a namiesto fotky
   * stojí placeholder. Nikdy nesmie byť prvý — prvý dekor je titulná fotka.
   */
  chyba?: boolean;
};

export type Tier = "premium" | "standard" | "basic";

export type Product = {
  slug: string;
  name: string;
  tier: Tier;
  tierLabel: string;
  tierNote: string;
  dim: string;
  w: number;
  d: number;
  h: number;
  aquarium: string;
  vol: string;
  price: string;
  /** plná cena LED verzie (podsvietenie), ak existuje v cenníku */
  priceLed?: string;
  desc: string;
  features: string[];
  decors: Decor[];
  cover: string;
  /**
   * Rozpracovaná skrinka z administrácie — na webe sa neukáže. Kým je
   * skrytá, smie byť neúplná (napríklad ešte bez fotky). Zverejniť sa dá
   * až vtedy, keď prejde kontrolou v app/katalog/kontrola.ts.
   */
  skryta?: boolean;
  /*
   * Vlastný obsah od majiteľa z administrácie (od 1. 12. 2026). Všetko je
   * nepovinné a len po slovensky; anglická verzia ho nepreberá. Web ho
   * vkladá do hotových sekcií detailu, takže vzhľad ostane jednotný.
   */
  /** titulok stránky pre vyhľadávače, inak „Skrinka {názov} cm | AQUAPRIME" */
  seoTitulok?: string;
  /** popis pre vyhľadávače, inak sa použije začiatok popisu */
  seoPopis?: string;
  /** ďalšie riadky do tabuľky parametrov */
  parametre?: { nazov: string; hodnota: string }[];
  /** ďalšie odseky s nadpisom pod popisom */
  texty?: { nadpis: string; text: string }[];
  /** vlastné otázky a odpovede, idú pred všeobecné */
  otazky?: { otazka: string; odpoved: string }[];
};

/* poradie radov na celom webe: klient nechce začínať najdrahším radom */
export const TIERS: { id: Tier; label: string; note: string }[] = [
  { id: "standard", label: "ŠTANDARD", note: "Bočnice a dvierka" },
  { id: "premium", label: "PREMIUM", note: "Kompletne opláštená" },
  { id: "basic", label: "BASIC", note: "Oceľový rám + vrchná doska" },
];

/**
 * Pôvodný katalóg v kóde. Web z neho beží, kým klient v administrácii
 * nič neuloží — potom má prednosť uložená verzia (app/katalog/skrinky.ts).
 *
 * Nečítaj ho priamo v komponentoch. Server berie katalóg cez
 * nacitajSkrinky(), prehliadač cez useKatalog(). Inak by sa zmeny
 * z administrácie na danom mieste neprejavili.
 */
export const SEED_PRODUKTY: Product[] = [
  {
    "slug": "premium-80x35x80",
    "name": "PREMIUM 80 × 35 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "80 × 35 × 80 cm",
    "w": 80,
    "d": 35,
    "h": 80,
    "aquarium": "80 × 35 cm (pôdorys)",
    "vol": "126 l",
    "price": "Na dopyt",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 80 × 35 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-black-matt-01.webp",
          "/img/products/premium-100x40x90-black-matt-05.webp",
          "/img/products/premium-100x40x90-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-06.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-2d-01.webp",
            "/img/products/led/led-black-matt-zlta-2d-02.webp",
            "/img/products/led/led-black-matt-zlta-2d-03.webp",
            "/img/products/led/led-black-matt-zlta-2d-04.webp",
            "/img/products/led/led-black-matt-zlta-2d-05.webp",
            "/img/products/led/led-black-matt-zlta-2d-06.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-2d-01.webp",
            "/img/products/led/led-black-matt-modra-2d-02.webp",
            "/img/products/led/led-black-matt-modra-2d-03.webp",
            "/img/products/led/led-black-matt-modra-2d-04.webp",
            "/img/products/led/led-black-matt-modra-2d-05.webp",
            "/img/products/led/led-black-matt-modra-2d-06.webp",
            "/img/products/led/led-black-matt-modra-2d-07.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-hunton-black-matt-04.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-07.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-05.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-01.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-02.webp",
          "/img/products/premium-100x40x80-dub-hunton-black-matt-20.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-hunton-zlta-2d-01.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-02.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-03.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-04.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-05.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-100x40x90-cool-white-07.webp",
          "/img/products/premium-100x40x90-cool-white-01.webp",
          "/img/products/premium-100x40x90-cool-white-03.webp",
          "/img/products/premium-100x40x90-cool-white-02.webp",
          "/img/products/premium-100x40x90-cool-white-09.webp",
          "/img/products/premium-100x40x80-cool-white-03.webp",
          "/img/products/premium-100x40x90-cool-white-04.webp",
          "/img/products/premium-100x40x90-cool-white-10.webp",
          "/img/products/premium-100x40x80-cool-white-20.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-cool-white-zlta-2d-01.webp",
            "/img/products/led/led-cool-white-zlta-2d-02.webp",
            "/img/products/led/led-cool-white-zlta-2d-03.webp",
            "/img/products/led/led-cool-white-zlta-2d-04.webp",
            "/img/products/led/led-cool-white-zlta-2d-05.webp",
            "/img/products/led/led-cool-white-zlta-2d-06.webp"
          ],
          "modra": [
            "/img/products/led/led-cool-white-modra-2d-01.webp",
            "/img/products/led/led-cool-white-modra-2d-02.webp",
            "/img/products/led/led-cool-white-modra-2d-03.webp",
            "/img/products/led/led-cool-white-modra-2d-04.webp",
            "/img/products/led/led-cool-white-modra-2d-05.webp",
            "/img/products/led/led-cool-white-modra-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-sonoma-01.webp",
          "/img/products/premium-100x40x90-dub-sonoma-03.webp",
          "/img/products/premium-100x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-04.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-05.webp",
          "/img/products/choco-vintage-oak-12.webp",
          "/img/products/choco-vintage-oak-09.webp",
          "/img/products/choco-vintage-oak-03.webp",
          "/img/products/choco-vintage-oak-06.webp",
          "/img/products/choco-vintage-oak-04.webp",
          "/img/products/premium-100x40x80-choco-vintage-oak-20.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-dub-spanielsky-01.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-02.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-03.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-04.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-05.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-06.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-07.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-08.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-2d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-04.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-05.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rad"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-orech-02.webp",
          "/img/products/standard-100x40x80-black-matt-orech-03.webp",
          "/img/products/standard-100x40x80-black-matt-orech-01.webp",
          "/img/products/standard-100x40x80-black-matt-orech-04.webp",
          "/img/products/standard-100x40x80-black-matt-orech-05.webp",
          "/img/products/standard-100x40x80-black-matt-orech-06.webp",
          "/img/products/standard-100x40x80-black-matt-orech-07.webp",
          "/img/products/standard-100x40x80-black-matt-orech-13.webp",
          "/img/products/standard-100x40x80-black-matt-orech-08.webp",
          "/img/products/premium-100x40x80-black-matt-orech-20.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/dub-spanielsky-black-matt-05.webp",
          "/img/products/dub-spanielsky-black-matt-09.webp",
          "/img/products/dub-spanielsky-black-matt-04.webp",
          "/img/products/dub-spanielsky-black-matt-06.webp",
          "/img/products/dub-spanielsky-black-matt-08.webp",
          "/img/products/dub-spanielsky-black-matt-01.webp",
          "/img/products/dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-100x40x80-dub-spanielsky-black-matt-20.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-100x40x80-antracit-01.webp",
          "/img/products/premium-100x40x80-antracit-02.webp",
          "/img/products/premium-100x40x80-antracit-04.webp",
          "/img/products/premium-100x40x80-antracit-20.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/premium-100x40x90-black-matt-01.webp"
  },
  {
    "slug": "premium-100x40x80",
    "name": "PREMIUM 100 × 40 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "100 × 40 × 80 cm",
    "w": 100,
    "d": 40,
    "h": 80,
    "aquarium": "100 × 40 cm (pôdorys)",
    "vol": "~200 l",
    "price": "335 €",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 100 × 40 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-black-matt-01.webp",
          "/img/products/premium-100x40x90-black-matt-05.webp",
          "/img/products/premium-100x40x90-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-06.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-2d-01.webp",
            "/img/products/led/led-black-matt-zlta-2d-02.webp",
            "/img/products/led/led-black-matt-zlta-2d-03.webp",
            "/img/products/led/led-black-matt-zlta-2d-04.webp",
            "/img/products/led/led-black-matt-zlta-2d-05.webp",
            "/img/products/led/led-black-matt-zlta-2d-06.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-2d-01.webp",
            "/img/products/led/led-black-matt-modra-2d-02.webp",
            "/img/products/led/led-black-matt-modra-2d-03.webp",
            "/img/products/led/led-black-matt-modra-2d-04.webp",
            "/img/products/led/led-black-matt-modra-2d-05.webp",
            "/img/products/led/led-black-matt-modra-2d-06.webp",
            "/img/products/led/led-black-matt-modra-2d-07.webp"
          ]
        }
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-hunton-black-matt-04.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-07.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-05.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-01.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-02.webp",
          "/img/products/premium-100x40x80-dub-hunton-black-matt-20.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-hunton-zlta-2d-01.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-02.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-03.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-04.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-05.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-06.webp"
          ]
        }
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-100x40x90-cool-white-07.webp",
          "/img/products/premium-100x40x90-cool-white-01.webp",
          "/img/products/premium-100x40x90-cool-white-03.webp",
          "/img/products/premium-100x40x90-cool-white-02.webp",
          "/img/products/premium-100x40x90-cool-white-09.webp",
          "/img/products/premium-100x40x80-cool-white-03.webp",
          "/img/products/premium-100x40x90-cool-white-04.webp",
          "/img/products/premium-100x40x90-cool-white-10.webp",
          "/img/products/premium-100x40x80-cool-white-20.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-cool-white-zlta-2d-01.webp",
            "/img/products/led/led-cool-white-zlta-2d-02.webp",
            "/img/products/led/led-cool-white-zlta-2d-03.webp",
            "/img/products/led/led-cool-white-zlta-2d-04.webp",
            "/img/products/led/led-cool-white-zlta-2d-05.webp",
            "/img/products/led/led-cool-white-zlta-2d-06.webp"
          ],
          "modra": [
            "/img/products/led/led-cool-white-modra-2d-01.webp",
            "/img/products/led/led-cool-white-modra-2d-02.webp",
            "/img/products/led/led-cool-white-modra-2d-03.webp",
            "/img/products/led/led-cool-white-modra-2d-04.webp",
            "/img/products/led/led-cool-white-modra-2d-05.webp",
            "/img/products/led/led-cool-white-modra-2d-06.webp"
          ]
        }
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-sonoma-01.webp",
          "/img/products/premium-100x40x90-dub-sonoma-03.webp",
          "/img/products/premium-100x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-04.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-05.webp",
          "/img/products/choco-vintage-oak-12.webp",
          "/img/products/choco-vintage-oak-09.webp",
          "/img/products/choco-vintage-oak-03.webp",
          "/img/products/choco-vintage-oak-06.webp",
          "/img/products/choco-vintage-oak-04.webp",
          "/img/products/premium-100x40x80-choco-vintage-oak-20.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-dub-spanielsky-01.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-02.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-03.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-04.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-05.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-06.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-07.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-08.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-2d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-04.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-05.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rad"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-orech-02.webp",
          "/img/products/standard-100x40x80-black-matt-orech-03.webp",
          "/img/products/standard-100x40x80-black-matt-orech-01.webp",
          "/img/products/standard-100x40x80-black-matt-orech-04.webp",
          "/img/products/standard-100x40x80-black-matt-orech-05.webp",
          "/img/products/standard-100x40x80-black-matt-orech-06.webp",
          "/img/products/standard-100x40x80-black-matt-orech-07.webp",
          "/img/products/standard-100x40x80-black-matt-orech-13.webp",
          "/img/products/standard-100x40x80-black-matt-orech-08.webp",
          "/img/products/premium-100x40x80-black-matt-orech-20.webp"
        ],
        "inherited": true,
        "illuFrom": "rad",
        "illuIdx": [
          0,
          1,
          2,
          3,
          4,
          5,
          6
        ]
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/dub-spanielsky-black-matt-05.webp",
          "/img/products/dub-spanielsky-black-matt-09.webp",
          "/img/products/dub-spanielsky-black-matt-04.webp",
          "/img/products/dub-spanielsky-black-matt-06.webp",
          "/img/products/dub-spanielsky-black-matt-08.webp",
          "/img/products/dub-spanielsky-black-matt-01.webp",
          "/img/products/dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-100x40x80-dub-spanielsky-black-matt-20.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-100x40x80-antracit-01.webp",
          "/img/products/premium-100x40x80-antracit-02.webp",
          "/img/products/premium-100x40x80-antracit-04.webp",
          "/img/products/premium-100x40x80-antracit-20.webp"
        ]
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/premium-100x40x90-black-matt-01.webp",
    "priceLed": "385 €"
  },
  {
    "slug": "premium-100x50x80",
    "name": "PREMIUM 100 × 50 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "100 × 50 × 80 cm",
    "w": 100,
    "d": 50,
    "h": 80,
    "aquarium": "100 × 50 cm (pôdorys)",
    "vol": "150 l",
    "price": "Na dopyt",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 100 × 50 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-black-matt-01.webp",
          "/img/products/premium-100x40x90-black-matt-05.webp",
          "/img/products/premium-100x40x90-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-06.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-2d-01.webp",
            "/img/products/led/led-black-matt-zlta-2d-02.webp",
            "/img/products/led/led-black-matt-zlta-2d-03.webp",
            "/img/products/led/led-black-matt-zlta-2d-04.webp",
            "/img/products/led/led-black-matt-zlta-2d-05.webp",
            "/img/products/led/led-black-matt-zlta-2d-06.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-2d-01.webp",
            "/img/products/led/led-black-matt-modra-2d-02.webp",
            "/img/products/led/led-black-matt-modra-2d-03.webp",
            "/img/products/led/led-black-matt-modra-2d-04.webp",
            "/img/products/led/led-black-matt-modra-2d-05.webp",
            "/img/products/led/led-black-matt-modra-2d-06.webp",
            "/img/products/led/led-black-matt-modra-2d-07.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-hunton-black-matt-04.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-07.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-05.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-01.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-02.webp",
          "/img/products/premium-100x40x80-dub-hunton-black-matt-20.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-hunton-zlta-2d-01.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-02.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-03.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-04.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-05.webp",
            "/img/products/led/led-dub-hunton-zlta-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-100x40x90-cool-white-07.webp",
          "/img/products/premium-100x40x90-cool-white-01.webp",
          "/img/products/premium-100x40x90-cool-white-03.webp",
          "/img/products/premium-100x40x90-cool-white-02.webp",
          "/img/products/premium-100x40x90-cool-white-09.webp",
          "/img/products/premium-100x40x80-cool-white-03.webp",
          "/img/products/premium-100x40x90-cool-white-04.webp",
          "/img/products/premium-100x40x90-cool-white-10.webp",
          "/img/products/premium-100x40x80-cool-white-20.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-cool-white-zlta-2d-01.webp",
            "/img/products/led/led-cool-white-zlta-2d-02.webp",
            "/img/products/led/led-cool-white-zlta-2d-03.webp",
            "/img/products/led/led-cool-white-zlta-2d-04.webp",
            "/img/products/led/led-cool-white-zlta-2d-05.webp",
            "/img/products/led/led-cool-white-zlta-2d-06.webp"
          ],
          "modra": [
            "/img/products/led/led-cool-white-modra-2d-01.webp",
            "/img/products/led/led-cool-white-modra-2d-02.webp",
            "/img/products/led/led-cool-white-modra-2d-03.webp",
            "/img/products/led/led-cool-white-modra-2d-04.webp",
            "/img/products/led/led-cool-white-modra-2d-05.webp",
            "/img/products/led/led-cool-white-modra-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-sonoma-01.webp",
          "/img/products/premium-100x40x90-dub-sonoma-03.webp",
          "/img/products/premium-100x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-04.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-05.webp",
          "/img/products/choco-vintage-oak-12.webp",
          "/img/products/choco-vintage-oak-09.webp",
          "/img/products/choco-vintage-oak-03.webp",
          "/img/products/choco-vintage-oak-06.webp",
          "/img/products/choco-vintage-oak-04.webp",
          "/img/products/premium-100x40x80-choco-vintage-oak-20.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-dub-spanielsky-01.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-02.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-03.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-04.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-05.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-06.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-07.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-08.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-2d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-04.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-05.webp",
            "/img/products/led/led-dub-spanielsky-zlta-2d-06.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rad"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-orech-02.webp",
          "/img/products/standard-100x40x80-black-matt-orech-03.webp",
          "/img/products/standard-100x40x80-black-matt-orech-01.webp",
          "/img/products/standard-100x40x80-black-matt-orech-04.webp",
          "/img/products/standard-100x40x80-black-matt-orech-05.webp",
          "/img/products/standard-100x40x80-black-matt-orech-06.webp",
          "/img/products/standard-100x40x80-black-matt-orech-07.webp",
          "/img/products/standard-100x40x80-black-matt-orech-13.webp",
          "/img/products/standard-100x40x80-black-matt-orech-08.webp",
          "/img/products/premium-100x40x80-black-matt-orech-20.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/dub-spanielsky-black-matt-05.webp",
          "/img/products/dub-spanielsky-black-matt-09.webp",
          "/img/products/dub-spanielsky-black-matt-04.webp",
          "/img/products/dub-spanielsky-black-matt-06.webp",
          "/img/products/dub-spanielsky-black-matt-08.webp",
          "/img/products/dub-spanielsky-black-matt-01.webp",
          "/img/products/dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-100x40x80-dub-spanielsky-black-matt-20.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-100x40x80-antracit-01.webp",
          "/img/products/premium-100x40x80-antracit-02.webp",
          "/img/products/premium-100x40x80-antracit-04.webp",
          "/img/products/premium-100x40x80-antracit-20.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/premium-100x40x90-black-matt-01.webp"
  },
  {
    "slug": "premium-120x40x80",
    "name": "PREMIUM 120 × 40 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "120 × 40 × 80 cm",
    "w": 120,
    "d": 40,
    "h": 80,
    "aquarium": "120 × 40 cm (pôdorys)",
    "vol": "~240 l",
    "price": "350 €",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 120 × 40 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ]
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ]
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ]
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/choco-vintage-oak-10.webp",
    "priceLed": "400 €"
  },
  {
    "slug": "premium-120x50x80",
    "name": "PREMIUM 120 × 50 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "120 × 50 × 80 cm",
    "w": 120,
    "d": 50,
    "h": 80,
    "aquarium": "120 × 50 cm (pôdorys)",
    "vol": "300 l",
    "price": "Na dopyt",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 120 × 50 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/choco-vintage-oak-10.webp"
  },
  {
    "slug": "premium-120x60x70",
    "name": "PREMIUM 120 × 60 × 70",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "120 × 60 × 70 cm",
    "w": 120,
    "d": 60,
    "h": 70,
    "aquarium": "120 × 60 cm (pôdorys)",
    "vol": "Na dopyt",
    "price": "Na dopyt",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 120 × 60 × 70 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/choco-vintage-oak-10.webp"
  },
  {
    "slug": "premium-150x50x80",
    "name": "PREMIUM 150 × 50 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "150 × 50 × 80 cm",
    "w": 150,
    "d": 50,
    "h": 80,
    "aquarium": "150 × 50 cm (pôdorys)",
    "vol": "~375 l",
    "price": "360 €",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 150 × 50 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/standard-200x60x60-dub-sonoma-01.webp",
    "priceLed": "410 €"
  },
  {
    "slug": "premium-150x60x80",
    "name": "PREMIUM 150 × 60 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "150 × 60 × 80 cm",
    "w": 150,
    "d": 60,
    "h": 80,
    "aquarium": "150 × 60 cm (pôdorys)",
    "vol": "540 l",
    "price": "Na dopyt",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 150 × 60 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/choco-vintage-oak-10.webp"
  },
  {
    "slug": "premium-160x50x80",
    "name": "PREMIUM 160 × 50 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "160 × 50 × 80 cm",
    "w": 160,
    "d": 50,
    "h": 80,
    "aquarium": "160 × 50 cm (pôdorys)",
    "vol": "400 l",
    "price": "Na dopyt",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 160 × 50 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/choco-vintage-oak-10.webp"
  },
  {
    "slug": "premium-160x60x80",
    "name": "PREMIUM 160 × 60 × 80",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "160 × 60 × 80 cm",
    "w": 160,
    "d": 60,
    "h": 80,
    "aquarium": "160 × 60 cm (pôdorys)",
    "vol": "~480 l",
    "price": "370 €",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 160 × 60 × 80 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-14.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-dub-spanielsky-zlta-3d-01.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-02.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-03.webp",
            "/img/products/led/led-dub-spanielsky-zlta-3d-04.webp"
          ]
        }
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/premium-100x40x90-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "led": {
          "zlta": [
            "/img/products/led/led-black-matt-zlta-3d-01.webp",
            "/img/products/led/led-black-matt-zlta-3d-02.webp",
            "/img/products/led/led-black-matt-zlta-3d-03.webp",
            "/img/products/led/led-black-matt-zlta-3d-04.webp"
          ],
          "modra": [
            "/img/products/led/led-black-matt-modra-3d-01.webp",
            "/img/products/led/led-black-matt-modra-3d-02.webp",
            "/img/products/led/led-black-matt-modra-3d-03.webp",
            "/img/products/led/led-black-matt-modra-3d-04.webp"
          ]
        },
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-spanielsky-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/premium-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-120x40x80-black-matt-orech-01.webp",
          "/img/products/premium-120x40x80-black-matt-orech-02.webp",
          "/img/products/premium-120x40x80-black-matt-orech-03.webp",
          "/img/products/premium-120x40x80-black-matt-orech-04.webp",
          "/img/products/premium-120x40x80-black-matt-orech-05.webp",
          "/img/products/premium-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-120x40x80-cool-white-01.webp",
          "/img/products/premium-120x40x80-cool-white-02.webp",
          "/img/products/premium-120x40x80-cool-white-03.webp",
          "/img/products/premium-120x40x80-cool-white-04.webp",
          "/img/products/premium-120x40x80-cool-white-05.webp",
          "/img/products/premium-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-120x40x80-antracit-01.webp",
          "/img/products/premium-120x40x80-antracit-02.webp",
          "/img/products/premium-120x40x80-antracit-03.webp",
          "/img/products/premium-120x40x80-antracit-04.webp",
          "/img/products/premium-120x40x80-antracit-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/dub-spanielsky-02.webp",
    "priceLed": "420 €"
  },
  {
    "slug": "premium-200x50x70",
    "name": "PREMIUM 200 × 50 × 70",
    "tier": "premium",
    "tierLabel": "PREMIUM",
    "tierNote": "Kompletne opláštená",
    "dim": "200 × 50 × 70 cm",
    "w": 200,
    "d": 50,
    "h": 70,
    "aquarium": "200 × 50 cm (pôdorys)",
    "vol": "~500 l",
    "price": "410 €",
    "desc": "Kompletne opláštená skrinka s oceľovým rámom v rozmere 200 × 50 × 70 cm. Vyberte si dostupný dekor; skrinku pri osadení vyrovnáte pomocou nastaviteľných nožičiek.",
    "features": [
      "Oceľový rám",
      "Úplné opláštenie v zvolenom dekore",
      "Bezúchytkové dvierka so symetrickou škárou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/premium-200x50x70-black-matt-01.webp",
          "/img/products/premium-200x50x70-black-matt-02.webp",
          "/img/products/premium-200x50x70-black-matt-03.webp",
          "/img/products/premium-200x50x70-black-matt-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/premium-200x50x70-dub-spanielsky-01.webp",
          "/img/products/premium-200x50x70-dub-spanielsky-02.webp",
          "/img/products/premium-200x50x70-dub-spanielsky-03.webp",
          "/img/products/premium-200x50x70-dub-spanielsky-04.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/premium-200x50x70-choco-vintage-oak-01.webp",
          "/img/products/premium-200x50x70-choco-vintage-oak-02.webp",
          "/img/products/premium-200x50x70-choco-vintage-oak-03.webp",
          "/img/products/premium-200x50x70-choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/premium-200x50x70-black-matt-orech-01.webp",
          "/img/products/premium-200x50x70-black-matt-orech-02.webp",
          "/img/products/premium-200x50x70-black-matt-orech-03.webp",
          "/img/products/premium-200x50x70-black-matt-orech-04.webp"
        ]
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/premium-200x50x70-cool-white-01.webp",
          "/img/products/premium-200x50x70-cool-white-02.webp",
          "/img/products/premium-200x50x70-cool-white-03.webp",
          "/img/products/premium-200x50x70-cool-white-04.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/premium-200x50x70-antracit-01.webp",
          "/img/products/premium-200x50x70-antracit-02.webp",
          "/img/products/premium-200x50x70-antracit-03.webp",
          "/img/products/premium-200x50x70-antracit-04.webp"
        ]
      },
      {
        "id": "artisan",
        "name": "Artisan",
        "swatch": [
          "/img/products/swatch-artisan.webp"
        ],
        "images": [
          "/img/products/premium-200x50x70-artisan-01.webp",
          "/img/products/premium-200x50x70-artisan-02.webp",
          "/img/products/premium-200x50x70-artisan-03.webp",
          "/img/products/premium-200x50x70-artisan-04.webp"
        ]
      },
      {
        "id": "artisan-cierna",
        "name": "Artisan / Čierna matná",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-200x50x70-artisan-cierna-01.webp",
          "/img/products/premium-200x50x70-artisan-cierna-02.webp",
          "/img/products/premium-200x50x70-artisan-cierna-03.webp",
          "/img/products/premium-200x50x70-artisan-cierna-04.webp"
        ]
      },
      {
        "id": "dub-hunton",
        "name": "Dub Hunton",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp"
        ],
        "images": [
          "/img/products/premium-200x50x70-dub-hunton-01.webp",
          "/img/products/premium-200x50x70-dub-hunton-02.webp",
          "/img/products/premium-200x50x70-dub-hunton-03.webp",
          "/img/products/premium-200x50x70-dub-hunton-04.webp"
        ]
      },
      {
        "id": "mouse-grey",
        "name": "Mouse Grey",
        "swatch": [
          "#9b9ea2"
        ],
        "images": [
          "/img/products/premium-200x50x70-mouse-grey-01.webp",
          "/img/products/premium-200x50x70-mouse-grey-02.webp",
          "/img/products/premium-200x50x70-mouse-grey-03.webp",
          "/img/products/premium-200x50x70-mouse-grey-04.webp"
        ]
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/premium-200x50x70-black-matt-01.webp",
    "priceLed": "460 €"
  },
  {
    "slug": "standard-80x35x80",
    "name": "ŠTANDARD 80 × 35 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "80 × 35 × 80 cm",
    "w": 80,
    "d": 35,
    "h": 80,
    "aquarium": "80 × 35 cm (pôdorys)",
    "vol": "126 l",
    "price": "Na dopyt",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 80 × 35 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-80x40x90-antracit-06.webp",
          "/img/products/standard-80x40x90-antracit-07.webp",
          "/img/products/standard-80x40x90-antracit-03.webp",
          "/img/products/standard-80x40x90-antracit-02.webp",
          "/img/products/standard-80x40x90-antracit-05.webp",
          "/img/products/standard-80x40x90-antracit-04.webp",
          "/img/products/standard-80x40x90-antracit-08.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-100x40x80-cool-white-03.webp",
          "/img/products/standard-100x40x80-cool-white-01.webp",
          "/img/products/standard-100x40x80-cool-white-02.webp",
          "/img/products/standard-100x40x80-cool-white-04.webp",
          "/img/products/standard-100x40x80-cool-white-05.webp",
          "/img/products/standard-100x40x90-cool-white-01.webp",
          "/img/products/standard-100x40x90-cool-white-02.webp",
          "/img/products/standard-200x60x60-cool-white-01.webp",
          "/img/products/standard-100x40x80-cool-white-10.webp",
          "/img/products/standard-100x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-orech-02.webp",
          "/img/products/standard-100x40x80-black-matt-orech-03.webp",
          "/img/products/standard-100x40x80-black-matt-orech-01.webp",
          "/img/products/standard-100x40x80-black-matt-orech-04.webp",
          "/img/products/standard-100x40x80-black-matt-orech-05.webp",
          "/img/products/standard-100x40x80-black-matt-orech-06.webp",
          "/img/products/standard-100x40x80-black-matt-orech-07.webp",
          "/img/products/standard-100x40x80-black-matt-orech-09.webp",
          "/img/products/standard-100x40x80-black-matt-orech-10.webp",
          "/img/products/standard-100x40x80-black-matt-orech-11.webp",
          "/img/products/standard-100x40x80-black-matt-orech-13.webp",
          "/img/products/standard-100x40x80-black-matt-orech-08.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 80 cm"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-02.webp",
          "/img/products/standard-100x40x80-black-matt-01.webp",
          "/img/products/standard-100x40x80-black-matt-03.webp",
          "/img/products/standard-100x40x80-black-matt-04.webp",
          "/img/products/standard-100x40x80-black-matt-05.webp",
          "/img/products/standard-100x40x90-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "artisan",
        "name": "Artisan",
        "swatch": [
          "/img/products/swatch-artisan.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-artisan-01.webp",
          "/img/products/standard-100x40x80-artisan-02.webp",
          "/img/products/standard-100x40x80-artisan-03.webp",
          "/img/products/standard-100x40x80-artisan-04.webp",
          "/img/products/standard-100x40x80-artisan-05.webp",
          "/img/products/standard-100x40x80-artisan-06.webp",
          "/img/products/standard-100x40x80-artisan-07.webp",
          "/img/products/standard-100x40x80-artisan-08.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-05.webp",
          "/img/products/choco-vintage-oak-12.webp",
          "/img/products/choco-vintage-oak-09.webp",
          "/img/products/choco-vintage-oak-03.webp",
          "/img/products/choco-vintage-oak-06.webp",
          "/img/products/choco-vintage-oak-01.webp",
          "/img/products/choco-vintage-oak-08.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-dub-spanielsky-01.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-02.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-03.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-04.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-05.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-06.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-07.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-08.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-hunton-black-matt-04.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-07.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-05.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-01.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rad"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-sonoma-01.webp",
          "/img/products/premium-100x40x90-dub-sonoma-03.webp",
          "/img/products/premium-100x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-05.webp",
          "/img/products/standard-80x40x90-dub-sonoma-01.webp",
          "/img/products/standard-80x40x90-dub-sonoma-03.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-80x40x90-artisan-antracit-03.webp",
          "/img/products/standard-80x40x90-artisan-antracit-04.webp",
          "/img/products/standard-80x40x90-artisan-antracit-05.webp",
          "/img/products/standard-80x40x90-artisan-antracit-09.webp",
          "/img/products/standard-80x40x90-artisan-antracit-08.webp",
          "/img/products/standard-80x40x90-artisan-antracit-02.webp",
          "/img/products/standard-80x40x90-artisan-antracit-06.webp",
          "/img/products/standard-80x40x90-artisan-antracit-07.webp",
          "/img/products/standard-80x40x90-artisan-antracit-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "80 × 40 × 90 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/dub-spanielsky-black-matt-05.webp",
          "/img/products/dub-spanielsky-black-matt-09.webp",
          "/img/products/dub-spanielsky-black-matt-04.webp",
          "/img/products/dub-spanielsky-black-matt-06.webp",
          "/img/products/dub-spanielsky-black-matt-08.webp",
          "/img/products/dub-spanielsky-black-matt-01.webp",
          "/img/products/dub-spanielsky-black-matt-03.webp",
          "/img/products/dub-spanielsky-black-matt-07.webp",
          "/img/products/dub-spanielsky-black-matt-10.webp",
          "/img/products/dub-spanielsky-black-matt-02.webp"
        ]
      }
    ],
    "cover": "/img/products/standard-80x40x90-antracit-06.webp"
  },
  {
    "slug": "standard-100x40x80",
    "name": "ŠTANDARD 100 × 40 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "100 × 40 × 80 cm",
    "w": 100,
    "d": 40,
    "h": 80,
    "aquarium": "100 × 40 cm (pôdorys)",
    "vol": "~200 l",
    "price": "305 €",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 100 × 40 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-80x40x90-antracit-06.webp",
          "/img/products/standard-80x40x90-antracit-07.webp",
          "/img/products/standard-80x40x90-antracit-03.webp",
          "/img/products/standard-80x40x90-antracit-02.webp",
          "/img/products/standard-80x40x90-antracit-05.webp",
          "/img/products/standard-80x40x90-antracit-04.webp",
          "/img/products/standard-80x40x90-antracit-08.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-100x40x80-cool-white-03.webp",
          "/img/products/standard-100x40x80-cool-white-01.webp",
          "/img/products/standard-100x40x80-cool-white-02.webp",
          "/img/products/standard-100x40x80-cool-white-04.webp",
          "/img/products/standard-100x40x80-cool-white-05.webp",
          "/img/products/standard-100x40x90-cool-white-01.webp",
          "/img/products/standard-100x40x90-cool-white-02.webp",
          "/img/products/standard-200x60x60-cool-white-01.webp",
          "/img/products/standard-100x40x80-cool-white-10.webp",
          "/img/products/standard-100x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "200 × 60 × 60 cm",
        "illuIdx": [
          7
        ]
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-orech-02.webp",
          "/img/products/standard-100x40x80-black-matt-orech-03.webp",
          "/img/products/standard-100x40x80-black-matt-orech-01.webp",
          "/img/products/standard-100x40x80-black-matt-orech-04.webp",
          "/img/products/standard-100x40x80-black-matt-orech-05.webp",
          "/img/products/standard-100x40x80-black-matt-orech-06.webp",
          "/img/products/standard-100x40x80-black-matt-orech-07.webp",
          "/img/products/standard-100x40x80-black-matt-orech-09.webp",
          "/img/products/standard-100x40x80-black-matt-orech-10.webp",
          "/img/products/standard-100x40x80-black-matt-orech-11.webp",
          "/img/products/standard-100x40x80-black-matt-orech-13.webp",
          "/img/products/standard-100x40x80-black-matt-orech-08.webp"
        ]
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-02.webp",
          "/img/products/standard-100x40x80-black-matt-01.webp",
          "/img/products/standard-100x40x80-black-matt-03.webp",
          "/img/products/standard-100x40x80-black-matt-04.webp",
          "/img/products/standard-100x40x80-black-matt-05.webp",
          "/img/products/standard-100x40x90-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuIdx": [
          4,
          7
        ]
      },
      {
        "id": "artisan",
        "name": "Artisan",
        "swatch": [
          "/img/products/swatch-artisan.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-artisan-01.webp",
          "/img/products/standard-100x40x80-artisan-02.webp",
          "/img/products/standard-100x40x80-artisan-03.webp",
          "/img/products/standard-100x40x80-artisan-04.webp",
          "/img/products/standard-100x40x80-artisan-05.webp",
          "/img/products/standard-100x40x80-artisan-06.webp",
          "/img/products/standard-100x40x80-artisan-07.webp",
          "/img/products/standard-100x40x80-artisan-08.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-05.webp",
          "/img/products/choco-vintage-oak-12.webp",
          "/img/products/choco-vintage-oak-09.webp",
          "/img/products/choco-vintage-oak-03.webp",
          "/img/products/choco-vintage-oak-06.webp",
          "/img/products/choco-vintage-oak-01.webp",
          "/img/products/choco-vintage-oak-08.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-dub-spanielsky-01.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-02.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-03.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-04.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-05.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-06.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-07.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-08.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-hunton-black-matt-04.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-07.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-05.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-01.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rad"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-sonoma-01.webp",
          "/img/products/premium-100x40x90-dub-sonoma-03.webp",
          "/img/products/premium-100x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-05.webp",
          "/img/products/standard-80x40x90-dub-sonoma-01.webp",
          "/img/products/standard-80x40x90-dub-sonoma-03.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-80x40x90-artisan-antracit-03.webp",
          "/img/products/standard-80x40x90-artisan-antracit-04.webp",
          "/img/products/standard-80x40x90-artisan-antracit-05.webp",
          "/img/products/standard-80x40x90-artisan-antracit-09.webp",
          "/img/products/standard-80x40x90-artisan-antracit-08.webp",
          "/img/products/standard-80x40x90-artisan-antracit-02.webp",
          "/img/products/standard-80x40x90-artisan-antracit-06.webp",
          "/img/products/standard-80x40x90-artisan-antracit-07.webp",
          "/img/products/standard-80x40x90-artisan-antracit-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "80 × 40 × 90 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/dub-spanielsky-black-matt-05.webp",
          "/img/products/dub-spanielsky-black-matt-09.webp",
          "/img/products/dub-spanielsky-black-matt-04.webp",
          "/img/products/dub-spanielsky-black-matt-06.webp",
          "/img/products/dub-spanielsky-black-matt-08.webp",
          "/img/products/dub-spanielsky-black-matt-01.webp",
          "/img/products/dub-spanielsky-black-matt-03.webp",
          "/img/products/dub-spanielsky-black-matt-07.webp",
          "/img/products/dub-spanielsky-black-matt-10.webp",
          "/img/products/dub-spanielsky-black-matt-02.webp"
        ]
      }
    ],
    "cover": "/img/products/standard-80x40x90-antracit-06.webp",
    "priceLed": "365 €"
  },
  {
    "slug": "standard-100x50x80",
    "name": "ŠTANDARD 100 × 50 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "100 × 50 × 80 cm",
    "w": 100,
    "d": 50,
    "h": 80,
    "aquarium": "100 × 50 cm (pôdorys)",
    "vol": "150 l",
    "price": "Na dopyt",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 100 × 50 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-80x40x90-antracit-06.webp",
          "/img/products/standard-80x40x90-antracit-07.webp",
          "/img/products/standard-80x40x90-antracit-03.webp",
          "/img/products/standard-80x40x90-antracit-02.webp",
          "/img/products/standard-80x40x90-antracit-05.webp",
          "/img/products/standard-80x40x90-antracit-04.webp",
          "/img/products/standard-80x40x90-antracit-08.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-100x40x80-cool-white-03.webp",
          "/img/products/standard-100x40x80-cool-white-01.webp",
          "/img/products/standard-100x40x80-cool-white-02.webp",
          "/img/products/standard-100x40x80-cool-white-04.webp",
          "/img/products/standard-100x40x80-cool-white-05.webp",
          "/img/products/standard-100x40x90-cool-white-01.webp",
          "/img/products/standard-100x40x90-cool-white-02.webp",
          "/img/products/standard-200x60x60-cool-white-01.webp",
          "/img/products/standard-100x40x80-cool-white-10.webp",
          "/img/products/standard-100x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-orech-02.webp",
          "/img/products/standard-100x40x80-black-matt-orech-03.webp",
          "/img/products/standard-100x40x80-black-matt-orech-01.webp",
          "/img/products/standard-100x40x80-black-matt-orech-04.webp",
          "/img/products/standard-100x40x80-black-matt-orech-05.webp",
          "/img/products/standard-100x40x80-black-matt-orech-06.webp",
          "/img/products/standard-100x40x80-black-matt-orech-07.webp",
          "/img/products/standard-100x40x80-black-matt-orech-09.webp",
          "/img/products/standard-100x40x80-black-matt-orech-10.webp",
          "/img/products/standard-100x40x80-black-matt-orech-11.webp",
          "/img/products/standard-100x40x80-black-matt-orech-13.webp",
          "/img/products/standard-100x40x80-black-matt-orech-08.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 80 cm"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-100x40x80-black-matt-02.webp",
          "/img/products/standard-100x40x80-black-matt-01.webp",
          "/img/products/standard-100x40x80-black-matt-03.webp",
          "/img/products/standard-100x40x80-black-matt-04.webp",
          "/img/products/standard-100x40x80-black-matt-05.webp",
          "/img/products/standard-100x40x90-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "artisan",
        "name": "Artisan",
        "swatch": [
          "/img/products/swatch-artisan.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-artisan-01.webp",
          "/img/products/standard-100x40x80-artisan-02.webp",
          "/img/products/standard-100x40x80-artisan-03.webp",
          "/img/products/standard-100x40x80-artisan-04.webp",
          "/img/products/standard-100x40x80-artisan-05.webp",
          "/img/products/standard-100x40x80-artisan-06.webp",
          "/img/products/standard-100x40x80-artisan-07.webp",
          "/img/products/standard-100x40x80-artisan-08.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-05.webp",
          "/img/products/choco-vintage-oak-12.webp",
          "/img/products/choco-vintage-oak-09.webp",
          "/img/products/choco-vintage-oak-03.webp",
          "/img/products/choco-vintage-oak-06.webp",
          "/img/products/choco-vintage-oak-01.webp",
          "/img/products/choco-vintage-oak-08.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/standard-100x40x80-dub-spanielsky-01.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-02.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-03.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-04.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-05.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-06.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-07.webp",
          "/img/products/standard-100x40x80-dub-spanielsky-08.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-hunton-black-matt-04.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-07.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-05.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-01.webp",
          "/img/products/premium-100x40x90-dub-hunton-black-matt-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rad"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/premium-100x40x90-dub-sonoma-01.webp",
          "/img/products/premium-100x40x90-dub-sonoma-03.webp",
          "/img/products/premium-100x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-05.webp",
          "/img/products/standard-80x40x90-dub-sonoma-01.webp",
          "/img/products/standard-80x40x90-dub-sonoma-03.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp",
          "/img/products/premium-100x40x90-dub-sonoma-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-80x40x90-artisan-antracit-03.webp",
          "/img/products/standard-80x40x90-artisan-antracit-04.webp",
          "/img/products/standard-80x40x90-artisan-antracit-05.webp",
          "/img/products/standard-80x40x90-artisan-antracit-09.webp",
          "/img/products/standard-80x40x90-artisan-antracit-08.webp",
          "/img/products/standard-80x40x90-artisan-antracit-02.webp",
          "/img/products/standard-80x40x90-artisan-antracit-06.webp",
          "/img/products/standard-80x40x90-artisan-antracit-07.webp",
          "/img/products/standard-80x40x90-artisan-antracit-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "80 × 40 × 90 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/dub-spanielsky-black-matt-05.webp",
          "/img/products/dub-spanielsky-black-matt-09.webp",
          "/img/products/dub-spanielsky-black-matt-04.webp",
          "/img/products/dub-spanielsky-black-matt-06.webp",
          "/img/products/dub-spanielsky-black-matt-08.webp",
          "/img/products/dub-spanielsky-black-matt-01.webp",
          "/img/products/dub-spanielsky-black-matt-03.webp",
          "/img/products/dub-spanielsky-black-matt-07.webp",
          "/img/products/dub-spanielsky-black-matt-10.webp",
          "/img/products/dub-spanielsky-black-matt-02.webp"
        ]
      }
    ],
    "cover": "/img/products/standard-80x40x90-antracit-06.webp"
  },
  {
    "slug": "standard-120x40x80",
    "name": "ŠTANDARD 120 × 40 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "120 × 40 × 80 cm",
    "w": 120,
    "d": 40,
    "h": 80,
    "aquarium": "120 × 40 cm (pôdorys)",
    "vol": "~240 l",
    "price": "330 €",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 120 × 40 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ]
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ]
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ]
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ]
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ]
      }
    ],
    "cover": "/img/products/standard-150x50x80-black-matt-02.webp",
    "priceLed": "390 €"
  },
  {
    "slug": "standard-120x50x80",
    "name": "ŠTANDARD 120 × 50 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "120 × 50 × 80 cm",
    "w": 120,
    "d": 50,
    "h": 80,
    "aquarium": "120 × 50 cm (pôdorys)",
    "vol": "300 l",
    "price": "Na dopyt",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 120 × 50 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      }
    ],
    "cover": "/img/products/standard-150x50x80-black-matt-02.webp"
  },
  {
    "slug": "standard-120x60x70",
    "name": "ŠTANDARD 120 × 60 × 70",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "120 × 60 × 70 cm",
    "w": 120,
    "d": 60,
    "h": 70,
    "aquarium": "120 × 60 cm (pôdorys)",
    "vol": "Na dopyt",
    "price": "Na dopyt",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 120 × 60 × 70 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      }
    ],
    "cover": "/img/products/standard-150x50x80-black-matt-02.webp"
  },
  {
    "slug": "standard-150x50x80",
    "name": "ŠTANDARD 150 × 50 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "150 × 50 × 80 cm",
    "w": 150,
    "d": 50,
    "h": 80,
    "aquarium": "150 × 50 cm (pôdorys)",
    "vol": "~375 l",
    "price": "340 €",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 150 × 50 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuIdx": [
          1,
          2,
          3,
          5,
          6
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      }
    ],
    "cover": "/img/products/choco-vintage-oak-10.webp",
    "priceLed": "400 €"
  },
  {
    "slug": "standard-150x60x80",
    "name": "ŠTANDARD 150 × 60 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "150 × 60 × 80 cm",
    "w": 150,
    "d": 60,
    "h": 80,
    "aquarium": "150 × 60 cm (pôdorys)",
    "vol": "540 l",
    "price": "Na dopyt",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 150 × 60 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      }
    ],
    "cover": "/img/products/standard-150x50x80-black-matt-02.webp"
  },
  {
    "slug": "standard-160x50x80",
    "name": "ŠTANDARD 160 × 50 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "160 × 50 × 80 cm",
    "w": 160,
    "d": 50,
    "h": 80,
    "aquarium": "160 × 50 cm (pôdorys)",
    "vol": "400 l",
    "price": "Na dopyt",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 160 × 50 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-80x40x90-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      }
    ],
    "cover": "/img/products/standard-150x50x80-black-matt-02.webp"
  },
  {
    "slug": "standard-160x60x80",
    "name": "ŠTANDARD 160 × 60 × 80",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "160 × 60 × 80 cm",
    "w": 160,
    "d": 60,
    "h": 80,
    "aquarium": "160 × 60 cm (pôdorys)",
    "vol": "~480 l",
    "price": "350 €",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 160 × 60 × 80 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/standard-200x60x60-dub-sonoma-01.webp",
          "/img/products/standard-200x60x60-dub-sonoma-03.webp",
          "/img/products/standard-200x60x60-dub-sonoma-05.webp",
          "/img/products/standard-200x60x60-dub-sonoma-02.webp",
          "/img/products/standard-80x40x90-dub-sonoma-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-150x50x80-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-04.webp",
          "/img/products/standard-100x40x90-black-matt-02.webp",
          "/img/products/standard-200x60x60-black-matt-02.webp",
          "/img/products/standard-150x50x80-black-matt-01.webp",
          "/img/products/standard-200x60x60-black-matt-03.webp",
          "/img/products/standard-200x60x60-black-matt-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/standard-200x60x60-antracit-03.webp",
          "/img/products/standard-200x60x60-antracit-04.webp",
          "/img/products/standard-200x60x60-antracit-05.webp",
          "/img/products/standard-200x60x60-antracit-01.webp",
          "/img/products/standard-80x40x90-antracit-01.webp",
          "/img/products/standard-200x60x60-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/choco-vintage-oak-10.webp",
          "/img/products/choco-vintage-oak-11.webp",
          "/img/products/choco-vintage-oak-02.webp",
          "/img/products/choco-vintage-oak-07.webp",
          "/img/products/choco-vintage-oak-04.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/dub-spanielsky-02.webp",
          "/img/products/dub-spanielsky-05.webp",
          "/img/products/dub-spanielsky-13.webp",
          "/img/products/dub-spanielsky-10.webp",
          "/img/products/dub-spanielsky-06.webp",
          "/img/products/dub-spanielsky-14.webp"
        ]
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-hunton-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-05.webp",
          "/img/products/standard-120x40x80-dub-hunton-black-matt-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-120x40x80-black-matt-orech-01.webp",
          "/img/products/standard-120x40x80-black-matt-orech-02.webp",
          "/img/products/standard-120x40x80-black-matt-orech-03.webp",
          "/img/products/standard-120x40x80-black-matt-orech-04.webp",
          "/img/products/standard-120x40x80-black-matt-orech-05.webp",
          "/img/products/standard-120x40x80-black-matt-orech-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-01.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-02.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-03.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-04.webp",
          "/img/products/standard-120x40x80-dub-spanielsky-black-matt-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [
          "/img/products/standard-120x40x80-artisan-antracit-01.webp",
          "/img/products/standard-120x40x80-artisan-antracit-02.webp",
          "/img/products/standard-120x40x80-artisan-antracit-03.webp",
          "/img/products/standard-120x40x80-artisan-antracit-04.webp",
          "/img/products/standard-120x40x80-artisan-antracit-05.webp",
          "/img/products/standard-120x40x80-artisan-antracit-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-120x40x80-cool-white-01.webp",
          "/img/products/standard-120x40x80-cool-white-02.webp",
          "/img/products/standard-120x40x80-cool-white-03.webp",
          "/img/products/standard-120x40x80-cool-white-04.webp",
          "/img/products/standard-120x40x80-cool-white-05.webp",
          "/img/products/standard-120x40x80-cool-white-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "120 × 40 × 80 cm"
      }
    ],
    "cover": "/img/products/standard-200x60x60-dub-sonoma-01.webp",
    "priceLed": "410 €"
  },
  {
    "slug": "standard-200x50x70",
    "name": "ŠTANDARD 200 × 50 × 70",
    "tier": "standard",
    "tierLabel": "ŠTANDARD",
    "tierNote": "Bočnice a dvierka",
    "dim": "200 × 50 × 70 cm",
    "w": 200,
    "d": 50,
    "h": 70,
    "aquarium": "200 × 50 cm (pôdorys)",
    "vol": "~500 l",
    "price": "420 €",
    "desc": "Skrinka s oceľovým rámom, bočnicami a dvierkami v rozmere 200 × 50 × 70 cm. Má nastaviteľné nožičky a priestor pod nádržou prístupný cez dvierka.",
    "features": [
      "Oceľový rám",
      "Bočnice a dvierka v zvolenom dekore",
      "Úložný priestor prístupný cez dvierka",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/standard-200x50x70-black-matt-01.webp"
        ]
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/standard-200x50x70-cool-white-01.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/standard-200x50x70-choco-vintage-oak-01.webp"
        ]
      },
      {
        "id": "black-matt-orech",
        "name": "Black Matt / Orech",
        "swatch": [
          "#17181a",
          "/img/products/swatch-orech.webp"
        ],
        "images": [
          "/img/products/standard-200x50x70-black-matt-orech-01.webp"
        ]
      },
      {
        "id": "dub-hunton",
        "name": "Dub Hunton",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp"
        ],
        "images": [
          "/img/products/standard-200x50x70-dub-hunton-01.webp"
        ]
      },
      {
        "id": "artisan",
        "name": "Artisan",
        "swatch": [
          "/img/products/swatch-artisan.webp"
        ],
        "images": [
          "/img/products/standard-200x50x70-artisan-01.webp"
        ]
      },
      {
        "id": "artisan-cierna",
        "name": "Artisan / Čierna matná",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#17181a"
        ],
        "images": [
          "/img/products/standard-200x50x70-artisan-cierna-01.webp"
        ]
      },
      {
        "id": "mouse-grey",
        "name": "Mouse Grey",
        "swatch": [
          "#9b9ea2"
        ],
        "images": [
          "/img/products/standard-200x50x70-mouse-grey-01.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "dub-hunton-black-matt",
        "name": "Dub Hunton / Black Matt",
        "swatch": [
          "/img/products/swatch-dub-hunton.webp",
          "#17181a"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "dub-spanielsky-black-matt",
        "name": "Dub španielsky / Čierna matná",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp",
          "#121316"
        ],
        "images": [],
        "chyba": true
      },
      {
        "id": "artisan-antracit",
        "name": "Artisan / Antracit",
        "swatch": [
          "/img/products/swatch-artisan.webp",
          "#40454a"
        ],
        "images": [],
        "chyba": true
      }
    ],
    "cover": "/img/products/standard-200x50x70-black-matt-01.webp",
    "priceLed": "480 €"
  },
  {
    "slug": "basic-80x35x80",
    "name": "BASIC 80 × 35 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "80 × 35 × 80 cm",
    "w": 80,
    "d": 35,
    "h": 80,
    "aquarium": "80 × 35 cm (pôdorys)",
    "vol": "126 l",
    "price": "Na dopyt",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 80 × 35 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-100x40x90-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-100x40x90-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-100x40x90-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      }
    ],
    "cover": "/img/products/basic-100x40x90-03.webp"
  },
  {
    "slug": "basic-100x40x80",
    "name": "BASIC 100 × 40 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "100 × 40 × 80 cm",
    "w": 100,
    "d": 40,
    "h": 80,
    "aquarium": "100 × 40 cm (pôdorys)",
    "vol": "~200 l",
    "price": "235 €",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 100 × 40 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-03.webp"
        ]
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-100x40x90-05.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-100x40x90-06.webp"
        ]
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-100x40x90-04.webp"
        ]
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-01.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-02.webp"
        ]
      }
    ],
    "cover": "/img/products/basic-100x40x90-03.webp"
  },
  {
    "slug": "basic-100x50x80",
    "name": "BASIC 100 × 50 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "100 × 50 × 80 cm",
    "w": 100,
    "d": 50,
    "h": 80,
    "aquarium": "100 × 50 cm (pôdorys)",
    "vol": "150 l",
    "price": "Na dopyt",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 100 × 50 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-100x40x90-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-100x40x90-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-100x40x90-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-100x40x90-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "100 × 40 × 90 cm"
      }
    ],
    "cover": "/img/products/basic-100x40x90-03.webp"
  },
  {
    "slug": "basic-120x40x80",
    "name": "BASIC 120 × 40 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "120 × 40 × 80 cm",
    "w": 120,
    "d": 40,
    "h": 80,
    "aquarium": "120 × 40 cm (pôdorys)",
    "vol": "~240 l",
    "price": "260 €",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 120 × 40 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      }
    ],
    "cover": "/img/products/basic-150x50x80-01.webp"
  },
  {
    "slug": "basic-120x50x80",
    "name": "BASIC 120 × 50 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "120 × 50 × 80 cm",
    "w": 120,
    "d": 50,
    "h": 80,
    "aquarium": "120 × 50 cm (pôdorys)",
    "vol": "300 l",
    "price": "Na dopyt",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 120 × 50 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      }
    ],
    "cover": "/img/products/basic-150x50x80-01.webp"
  },
  {
    "slug": "basic-120x60x70",
    "name": "BASIC 120 × 60 × 70",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "120 × 60 × 70 cm",
    "w": 120,
    "d": 60,
    "h": 70,
    "aquarium": "120 × 60 cm (pôdorys)",
    "vol": "Na dopyt",
    "price": "Na dopyt",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 120 × 60 × 70 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      }
    ],
    "cover": "/img/products/basic-150x50x80-01.webp"
  },
  {
    "slug": "basic-150x50x80",
    "name": "BASIC 150 × 50 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "150 × 50 × 80 cm",
    "w": 150,
    "d": 50,
    "h": 80,
    "aquarium": "150 × 50 cm (pôdorys)",
    "vol": "~375 l",
    "price": "270 €",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 150 × 50 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ]
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ]
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ]
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ]
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ]
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ]
      }
    ],
    "cover": "/img/products/basic-150x50x80-03.webp"
  },
  {
    "slug": "basic-150x60x80",
    "name": "BASIC 150 × 60 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "150 × 60 × 80 cm",
    "w": 150,
    "d": 60,
    "h": 80,
    "aquarium": "150 × 60 cm (pôdorys)",
    "vol": "540 l",
    "price": "Na dopyt",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 150 × 60 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      }
    ],
    "cover": "/img/products/basic-150x50x80-01.webp"
  },
  {
    "slug": "basic-160x50x80",
    "name": "BASIC 160 × 50 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "160 × 50 × 80 cm",
    "w": 160,
    "d": 50,
    "h": 80,
    "aquarium": "160 × 50 cm (pôdorys)",
    "vol": "400 l",
    "price": "Na dopyt",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 160 × 50 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      }
    ],
    "cover": "/img/products/basic-150x50x80-01.webp"
  },
  {
    "slug": "basic-160x60x80",
    "name": "BASIC 160 × 60 × 80",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "160 × 60 × 80 cm",
    "w": 160,
    "d": 60,
    "h": 80,
    "aquarium": "160 × 60 cm (pôdorys)",
    "vol": "~480 l",
    "price": "280 €",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 160 × 60 × 80 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "rozmer",
        "illuSize": "150 × 50 × 80 cm"
      }
    ],
    "cover": "/img/products/basic-150x50x80-06.webp"
  },
  {
    "slug": "basic-200x50x70",
    "name": "BASIC 200 × 50 × 70",
    "tier": "basic",
    "tierLabel": "BASIC",
    "tierNote": "Oceľový rám + vrchná doska",
    "dim": "200 × 50 × 70 cm",
    "w": 200,
    "d": 50,
    "h": 70,
    "aquarium": "200 × 50 cm (pôdorys)",
    "vol": "~500 l",
    "price": "320 €",
    "desc": "Otvorený oceľový rám s vrchnou doskou v rozmere 200 × 50 × 70 cm. Nastaviteľné nožičky umožňujú vyrovnanie pri osadení.",
    "features": [
      "Otvorený oceľový rám",
      "Vrchná doska v zvolenom dekore",
      "Otvorený prístup k priestoru pod nádržou",
      "Nastaviteľné nožičky na vyrovnanie skrinky"
    ],
    "decors": [
      {
        "id": "antracit",
        "name": "Antracit",
        "swatch": [
          "#40454a"
        ],
        "images": [
          "/img/products/basic-150x50x80-04.webp"
        ],
        "inherited": true,
        "illuFrom": "dvierka",
        "illuDvierka": 3
      },
      {
        "id": "black-matt",
        "name": "Black Matt",
        "swatch": [
          "#17181a"
        ],
        "images": [
          "/img/products/basic-150x50x80-01.webp"
        ],
        "inherited": true,
        "illuFrom": "dvierka",
        "illuDvierka": 3
      },
      {
        "id": "cool-white",
        "name": "Cool White",
        "swatch": [
          "#eef0f0"
        ],
        "images": [
          "/img/products/basic-150x50x80-05.webp"
        ],
        "inherited": true,
        "illuFrom": "dvierka",
        "illuDvierka": 3
      },
      {
        "id": "dub-sonoma",
        "name": "Dub Sonoma",
        "swatch": [
          "/img/products/swatch-dub-sonoma.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-03.webp"
        ],
        "inherited": true,
        "illuFrom": "dvierka",
        "illuDvierka": 3
      },
      {
        "id": "dub-spanielsky",
        "name": "Dub španielsky",
        "swatch": [
          "/img/products/swatch-dub-spanielsky.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-02.webp"
        ],
        "inherited": true,
        "illuFrom": "dvierka",
        "illuDvierka": 3
      },
      {
        "id": "choco-vintage-oak",
        "name": "Choco Vintage Oak",
        "swatch": [
          "/img/products/swatch-choco-vintage-oak.webp"
        ],
        "images": [
          "/img/products/basic-150x50x80-06.webp"
        ],
        "inherited": true,
        "illuFrom": "dvierka",
        "illuDvierka": 3
      }
    ],
    "cover": "/img/products/basic-150x50x80-04.webp"
  }
];
export function najdiProdukt(katalog: Product[], slug: string): Product | undefined {
  return katalog.find((p) => p.slug === slug);
}

/**
 * Cena v eurách, alebo null pri rozmeroch, ktoré klient zatiaľ neocenil.
 * Také skrinky sa dajú vypýtať cez dopyt, ale nie vložiť do košíka a ani
 * nesmú kaziť cenové kotvy konfigurátora.
 */
export function nafoteneDekory(p: Product): Decor[] {
  // dekor bez fotky nepustíme ani keď nemá príznak chyby — v administrácii
  // ho klient môže pridať skôr, než k nemu nahrá prvú fotku
  return p.decors.filter((d) => !d.chyba && d.images.length > 0);
}

export function cenaEur(p: Product): number | null {
  const n = parseFloat(p.price.replace(/[^\d,.]/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Farba LED podsvietenia, ktorú si zákazník objednal. */
export type LedFarba = "zlta" | "modra";

/**
 * Plná cena skrinky s LED podsvietením, alebo null, keď LED verzia nemá
 * v cenníku cenu. Bez ceny sa LED objednať nedá (detail ani košík ju
 * neponúknu a platba ju odmietne), dá sa len vypýtať cez dopyt.
 */
/**
 * Automatický titulok stránky skrinky, keď majiteľ nenapíše vlastný SEO titulok.
 * Názov môže byť krátky („80x35x80") aj celý („Skrinka pod akvárium AQUAPRIME
 * ŠTANDARD 80 × 35 × 80"), preto sa „Skrinka", „cm" a značka pridajú len vtedy,
 * keď v názve ešte nie sú.
 */
export function automatickyTitulok(name: string): string {
  let t = name.trim().replace(/\s+/g, " ");
  const n = t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (!/^(skrinka|stolik|podstavec|akvarijna skrinka)\b/.test(n)) t = `Skrinka ${t}`;
  if (!/\bcm\b/.test(n)) t = `${t} cm`;
  if (!n.includes("aquaprime")) t = `${t} | AQUAPRIME`;
  return t;
}

export function cenaLedEur(p: Product): number | null {
  if (!p.priceLed || cenaEur(p) === null) return null;
  const n = parseFloat(p.priceLed.replace(/[^\d,.]/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}
