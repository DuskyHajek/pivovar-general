import type { Copy } from "./types";

export const nav: { href: string; label: Copy }[] = [
  { href: "/piva", label: { sk: "Pivá", en: "Beers" } },
  { href: "/o-nas", label: { sk: "O nás", en: "About" } },
  { href: "/velkoobchod", label: { sk: "Veľkoobchod", en: "Wholesale" } },
  { href: "/blog", label: { sk: "Blog", en: "Journal" } },
  { href: "/faq", label: { sk: "FAQ", en: "FAQ" } },
  { href: "/kontakt", label: { sk: "Kontakt", en: "Contact" } },
];

export const ui = {
  skip: { sk: "Preskočiť na obsah", en: "Skip to content" },
  shop: { sk: "E-shop", en: "Shop" },
  beers: { sk: "Pozrieť pivá", en: "See the beers" },
  story: { sk: "Príbeh pivovaru", en: "The brewery story" },
  wholesale: { sk: "Pivo do podniku", en: "Beer for your venue" },
  read: { sk: "Čítať", en: "Read" },
  allPosts: { sk: "Všetky články", en: "All articles" },
  allBeers: { sk: "Celá ponuka", en: "The full list" },
  buy: { sk: "Kúpiť v e-shope", en: "Buy in the shop" },
  related: { sk: "Ďalšie pivá v podobnom duchu", en: "More beers in a similar vein" },
  style: { sk: "Štýl", en: "Style" },
  plato: { sk: "Stupňovitosť", en: "Original gravity" },
  abv: { sk: "Alkohol", en: "Alcohol" },
  packs: { sk: "Balenie", en: "Pack" },
  address: { sk: "Predajňa", en: "Shop" },
  hours: { sk: "Otváracie hodiny", en: "Opening hours" },
  billing: { sk: "Fakturačné údaje", en: "Billing details" },
  map: { sk: "Otvoriť mapu", en: "Open the map" },
  call: { sk: "Zavolať", en: "Call" },
  write: { sk: "Napísať", en: "Email" },
  ageTitle: { sk: "Pivo je pre dospelých", en: "This beer is for adults" },
  ageBody: {
    sk: "Alkoholické pivo predávame ľuďom od 18 rokov. Nealko pivá sú v ponuke označené.",
    en: "We sell beer with alcohol to people aged 18 and over. Non-alcoholic beers are marked in the list.",
  },
  ageOk: { sk: "Mám 18 alebo viac", en: "I am 18 or over" },
  drink: {
    sk: "Alkohol pite s mierou. Je určený ľuďom od 18 rokov.",
    en: "Drink alcohol in moderation. It is for people aged 18 and over.",
  },
  language: { sk: "English", en: "Slovenčina" },
  look: { sk: "Vzhľad", en: "Look" },
  themes: {
    original: { sk: "Pôvodná", en: "Original" },
    green: { sk: "Zelená", en: "Green" },
    night: { sk: "Nočný let", en: "Night flight" },
  },
  instagram: { sk: "Teraz vo varni", en: "In the brewhouse now" },
  homeKicker: { sk: "Bratislava", en: "Bratislava" },
  families: {
    lager: { sk: "Ležiaky", en: "Lagers" },
    hop: { sk: "Chmeľ a IPA", en: "Hops and IPA" },
    sour: { sk: "Kyseláče", en: "Sours" },
    none: { sk: "Nealko", en: "No alcohol" },
    special: { sk: "Špeciály", en: "Specials" },
  },
} as const;
