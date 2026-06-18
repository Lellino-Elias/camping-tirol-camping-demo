import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-tirol";

const campingTirol: CampsiteConfig = {
  name: "Camping „Lienzer Dolomiten“",
  shortName: "Dolomiten",
  slug: "camping-tirol",
  ort: "Tassenbach",
  region: "Osttirol",
  brandKind: "Camping",
  regionLong: "Hochpustertal · Osttirol · Österreich",

  heroVariant: "center",

  claim: "Dein Bergsommer am Fuß der Dolomiten",
  claimEmphasis: "am Fuß der Dolomiten",
  emailDetail: "euer ruhiger Platz am Waldrand zwischen Strassen und Sillian",
  intro:
    "Ein familiär geführter Platz in Tassenbach, mitten im Hochpustertal: parzellierte Stellplätze am Waldrand, Bergblick ringsum und Tag wie Nacht angenehm ruhig — Osttirol zum Ankommen.",

  statement: {
    text: "Hier stehst du eben am Waldrand — und blickst vom Stellplatz direkt auf die Lienzer Dolomiten.",
    emphasis: "Lienzer Dolomiten",
  },

  pillars: [
    {
      title: "Mitten in der Natur",
      text: "Der Platz liegt im Tal am Waldrand, umgeben von Wiesen und Wald — ruhig und mittendrin in Osttirol.",
      image: { src: `${IMG}/gallery-33bb57ef48.webp`, alt: "Camping Lienzer Dolomiten im bewaldeten Tal bei Tassenbach" },
    },
    {
      title: "Bei Familie Wieser",
      text: "Familie Wieser führt den Campingplatz selbst — du wirst hier als Gast wie ein Freund empfangen.",
      image: { src: `${IMG}/gallery-9e9d02e9c2.webp`, alt: "Haupthaus mit Rezeption und Blumenschmuck am Campingplatz" },
    },
    {
      title: "Ruhe, Tag und Nacht",
      text: "Tagsüber wie nachts bleibt es hier ruhig — feste Ruhezeiten sorgen für erholsamen Schlaf.",
      image: { src: `${IMG}/gallery-9fade061be.webp`, alt: "Wohnwagen auf dem Stellplatz vor dem Bergpanorama des Hochpustertals" },
    },
  ],

  usps: [
    "Gratis Warmduschen",
    "Gratis WLAN am Platz",
    "Parzellierte Stellplätze",
    "Hunde willkommen",
    "Fahrradverleih",
    "Direkt an der Bahn",
  ],

  trust: {
    heading: "Darauf ist in Tassenbach Verlass",
    headingEmphasis: "Verlass",
    intro:
      "Ein kleiner, parzellierter Platz in Familienhand: gratis warm duschen, WLAN auf der ganzen Anlage und eine Lage, die tagsüber wie nachts ruhig bleibt — dazu der Blick auf die Lienzer Dolomiten.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-c4e8ce6529.webp`, alt: "Luftaufnahme: Camping Lienzer Dolomiten im Hochpustertal mit Bergpanorama" },
  },

  camping: {
    heading: "Dein Platz in Tassenbach",
    intro:
      "Eben, parzelliert und ruhig: Stellplätze für Wohnwagen, Wohnmobil und Zelt — dazu ein Campingstüberl, gratis Duschen und WLAN auf der ganzen Anlage.",
    features: [
      {
        title: "Parzellierte Stellplätze",
        text: "Eigene, eingeteilte Stellplätze auf ebener Wiese — Platz für Wohnwagen, Wohnmobil und das Auto daneben.",
        image: { src: `${IMG}/gallery-e9de70648d.webp`, alt: "Parzellierte Stellplätze auf ebener Wiese aus der Luft" },
      },
      {
        title: "Stellplätze mit Bergblick",
        text: "Von vielen Plätzen blickst du morgens direkt auf die Berge rund um das Hochpustertal.",
        image: { src: `${IMG}/gallery-0e29fc00ac.webp`, alt: "Wohnmobile am Stellplatz mit Blick auf die Berge" },
      },
      {
        title: "Unser Campingstüberl",
        text: "Im Campingstüberl gibt es Speisen und Getränke — drinnen und draußen im Biergarten.",
        image: { src: `${IMG}/gallery-d70df47f18.webp`, alt: "Biergarten am Campingstüberl mit Bänken und Sonnenschirm" },
      },
      {
        title: "Stimmungsvolle Abende",
        text: "Wenn die Sonne hinter den Bergen versinkt, wird es am Platz besonders ruhig und gemütlich.",
        image: { src: `${IMG}/gallery-251db3dad6.webp`, alt: "Sonnenuntergang über dem Campingplatz" },
      },
      {
        title: "Liebevoll gepflegt",
        text: "Blühende Beete und saubere Wege zeigen, dass sich hier jemand persönlich um den Platz kümmert.",
        image: { src: `${IMG}/gallery-69c33151e3.webp`, alt: "Blühender Vorgarten vor dem Haupthaus des Campingplatzes" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Osttirol vor der Tür",
    intro:
      "Wandern, Paragleiten, Radfahren: Die Lienzer Dolomiten und das Hochpustertal beginnen direkt am Campingplatz.",
    items: [
      {
        title: "Wandern in den Dolomiten",
        text: "Vom Talboden bis zu den Gipfeln der Lienzer Dolomiten führen Wege für jede Kondition.",
        image: { src: `${IMG}/gallery-00240a4efd.webp`, alt: "Blick auf die schneebedeckten Lienzer Dolomiten über dem grünen Tal" },
      },
      {
        title: "Paragleiten",
        text: "Bei Paragleitern beliebt — die weite Bergkulisse rund um Tassenbach lädt zum Fliegen ein.",
        image: { src: `${IMG}/gallery-9b87519313.webp`, alt: "Paragleiter auf der Wiese vor der Bergkulisse" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Hochpustertal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Tassenbach liegt an der Drautalstraße (B100) zwischen Sillian und Strassen — rund 3 km nach Sillian, etwa 2 km vor Strassen.",
      },
      {
        title: "Mit der Bahn",
        text: "Die ÖBB-Haltestelle Tassenbach liegt in unmittelbarer Nähe des Platzes — Verbindungen Richtung Lienz und Italien.",
      },
      {
        title: "Gästekarte & Gratisbus",
        text: "Mit der Gästekarte fährst du im Sommer gratis mit den Regionalbussen durch Osttirol.",
      },
    ],
  },

  galerie: {
    heading: "Eindrücke aus Tassenbach",
    headingEmphasis: "Tassenbach",
    intro:
      "Sonnenuntergänge über dem Tal, ein Platz zum Spielen und gemütliche Stunden im Stüberl — ein paar Eindrücke vom Campingleben.",
    tag: "April bis Oktober",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-e340613f3f.webp`, alt: "Campingplatz im Abendlicht aus der Luft" },
      { src: `${IMG}/gallery-4b89c1e3c5.webp`, alt: "Spielplatz und Zeltwiese mit Bergblick am Platz" },
      { src: `${IMG}/gallery-b5fb0a1020.webp`, alt: "Überdachter Sitzbereich im Campingstüberl" },
      { src: `${IMG}/gallery-a60321e228.webp`, alt: "Oldtimer-Traktoren-Treffen auf dem Campingplatz" },
    ],
  },

  booking: {
    heading: "Frag deinen Platz in Tassenbach an",
    headingEmphasis: "Tassenbach",
    intro:
      "Wähle Zeitraum und Personen — die Familie Wieser meldet sich mit einem unverbindlichen Angebot. Reservierung über das Formular, ab 3 Nächten.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise zur Orientierung — die genauen Tarife stehen nur in der Preisliste (PDF) auf der Website; bitte vor der Buchung bestätigen lassen. Mindestaufenthalt bei Reservierung: 3 Nächte.",
    highlight: {
      title: "CampingCard ACSI",
      text: "Mit ACSI-Karte gilt: 7 Nächte zahlen, 6 bleiben — ebenso 14=12 und 21=18.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 36, perExtraGuest: 9 },
      { id: "zelt", label: "Zeltplatz", perNight: 28, perExtraGuest: 9 },
    ],
  },

  kontakt: {
    coords: { lat: 46.745605, lng: 12.463238 },
    tel: "",
    telHref: "",
    mail: "impressum@camping-tirol.at",
    facebook: "https://www.facebook.com/people/Camping-Lienzer-Dolomiten/100068847330999/",
    adresse: "Tassenbach 23 · 9918 Strassen · Osttirol",
  },

  languages: ["DE", "EN", "IT"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Campingstüberl", href: "#camping" },
      ],
    },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    {
      label: "Preise & Anreise",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default campingTirol;
