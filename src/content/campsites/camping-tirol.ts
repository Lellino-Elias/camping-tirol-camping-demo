import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-tirol";

const campingTirol: CampsiteConfig = {
  name: "Camping „Lienzer Dolomiten“",
  shortName: "Dolomiten",
  slug: "camping-tirol",
  ort: "Tassenbach",
  region: "Osttirol",
  brandKind: "Camping in Osttirol",
  regionLong: "Hochpustertal · Osttirol · Tirol",

  heroVariant: "center",

  claim: "Ruhig campen am Fuß der Lienzer Dolomiten",
  claimEmphasis: "Lienzer Dolomiten",
  emailDetail: "euer ruhiger Platz zwischen Wald und Fluss",
  intro:
    "Bei Familie Wieser campst du am Ortsrand von Tassenbach — ruhig, parzelliert und mit kurzen Wegen, zwischen Wald, Fluss und den Gipfeln der Lienzer Dolomiten, mitten im Hochpustertal.",

  statement: {
    text: "Am Waldrand, am Fluss und am Ortsrand gelegen — hier ist es Tag und Nacht wirklich ruhig.",
    emphasis: "Tag und Nacht",
  },

  pillars: [],

  usps: [
    "Gratis Warmduschen",
    "Gratis WLAN am Stellplatz",
    "Gästekarte & Gratisbus",
    "Fahrradverleih (E-Bikes)",
    "Parzellierte Stellplätze",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Ruhig gelegen, gut ausgestattet",
    headingEmphasis: "gut ausgestattet",
    intro:
      "Elf WCs, fünfzehn warme Duschen mit Fußbodenheizung, Wasch- und Geschirrspülräume, Waschmaschinen und Trockner — dazu gratis Warmduschen, WLAN auf der ganzen Anlage und ein parzellierter, ruhiger Platz.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: {
      src: `${IMG}/gallery-c4e8ce6529.webp`,
      alt: "Luftaufnahme des Camping Lienzer Dolomiten in Tassenbach: Stellplätze am Waldrand mit Talblick ins Hochpustertal",
    },
  },

  camping: {
    heading: "Dein Stellplatz in Tassenbach",
    intro:
      "Parzellierte Stellplätze am Ortsrand, am Wald- und Flussrand gelegen — mit 6-A-Stromanschluss, modernen Sanitäranlagen und kurzen Wegen zur Rezeption.",
    features: [],
  },

  anreise: {
    heading: "Dein Weg ins Hochpustertal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Drautal Straße (B100) bzw. das Pustertal erreichst du Tassenbach bei Strassen — der Platz liegt am Ortsrand und ist ausgeschildert.",
      },
      {
        title: "Mit der Bahn",
        text: "Die ÖBB-Haltestelle Tassenbach liegt direkt nebenan — mit Verbindungen Richtung Lienz und ins Pustertal nach Italien.",
      },
      {
        title: "Mit Bus & Gästekarte",
        text: "Mit der Gästekarte fährst du gratis mit den Regionalbussen durch Osttirol — viele Linien starten in Lienz.",
      },
      {
        title: "Per Rad",
        text: "Der Radweg Toblach – Innichen – Lienz führt nahe am Platz vorbei; Räder und E-Bikes leihst du direkt bei uns.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke aus dem Hochpustertal",
    headingEmphasis: "Hochpustertal",
    intro: "Ein Blick über das Tal und die Lienzer Dolomiten rund um den Platz in Tassenbach.",
    tag: "Osttirol",
    images: [
      {
        src: `${IMG}/gallery-0e29fc00ac.webp`,
        alt: "Wohnmobile auf den Stellplätzen des Camping Lienzer Dolomiten mit Bergkulisse im Hintergrund",
      },
      {
        src: `${IMG}/gallery-e9de70648d.webp`,
        alt: "Luftbild des Campingplatzes mit dem Empfangsgebäude, Wohnwagen und grüner Talwiese im Sommer",
      },
      {
        src: `${IMG}/gallery-e340613f3f.webp`,
        alt: "Vogelperspektive auf den Camping Lienzer Dolomiten in Tassenbach: Stellplätze, Wohnmobile und das Empfangsgebäude im Überblick bei goldenem Sommerlicht",
      },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz in Tassenbach",
    headingEmphasis: "deinen Platz",
    intro:
      "Anfragen und Reservierungen laufen ausschließlich über das Online-Formular (7 Tage vor Ankunft) — telefonisch oder per Mail sind keine Buchungen möglich.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise je Stellplatz/Nacht (Preisliste 2025) — zzgl. € 6 pro Person (ab 15 J.), Kind 3–14 J. € 5,50, Strom 6 A € 3 und Kurtaxe € 2,60 pro Person/Nacht.",
    highlight: {
      title: "Warmduschen & WLAN gratis",
      text: "Warmes Duschen und WLAN auf der ganzen Anlage sind für unsere Gäste kostenlos.",
    },
    categories: [
      { id: "wohnwagen", label: "Wohnwagen / Wohnmobil", perNight: 14, perExtraGuest: 6 },
      { id: "zelt-pkw", label: "Zelt mit PKW", perNight: 9.5, perExtraGuest: 6 },
      { id: "zelt-rad", label: "Zelt mit Rad / Motorrad", perNight: 4.5, perExtraGuest: 6 },
    ],
  },

  kontakt: {
    coords: { lat: 46.745605, lng: 12.463238 },
    tel: "Anfrage übers Formular",
    telHref: "#booking",
    mail: "impressum@camping-tirol.at",
    facebook: "https://www.facebook.com/people/Camping-Lienzer-Dolomiten/100068847330999/",
    adresse: "Tassenbach 23 · 9918 Strassen · Osttirol",
  },

  languages: ["DE", "EN", "IT"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Preise", href: "#booking" },
    { label: "Anreise", href: "#anreise" },
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default campingTirol;
