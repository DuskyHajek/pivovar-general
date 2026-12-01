import type { Beer, BeerFamily, BeerFormat, Copy } from "./types";

export const familyOrder: BeerFamily[] = ["lager", "hop", "sour", "none", "special"];

export const pexesoSlugs = [
  "grunt-11",
  "citra-12",
  "patriot-14",
  "betty",
  "chose-gose-10",
  "big-lemonski-14",
  "passion-fruit-10",
  "rainbow-dragon-12",
];

const can: BeerFormat = {
  kind: "can",
  label: { sk: "Plechovka 500 ml", en: "500 ml can" },
};

const party: BeerFormat = {
  kind: "party",
  label: { sk: "Party súdok 5 l", en: "5 l party keg" },
};

function keg(sk: string, en: string): BeerFormat {
  return { kind: "keg", label: { sk, en } };
}

const kegAny = keg("Sud", "Keg");
const keg1530 = keg("Sud 15 / 30 l", "Keg 15 / 30 l");
const keg153050 = keg("Sud 15 / 30 / 50 l", "Keg 15 / 30 / 50 l");

function abv(sk: string, en: string): Copy {
  return { sk, en };
}

export const beers: Beer[] = [
  {
    slug: "grunt-11",
    name: "GRUNT 11°",
    family: "lager",
    style: { sk: "Svetlý výčapný ležiak", en: "Pale draught lager" },
    summary: {
      sk: "Svetlý výčapný ležiak z pivovaru General.",
      en: "A pale draught lager from Pivovar General.",
    },
    plato: "11°",
    abv: abv("4,4 %", "4.4%"),
    image: "/media/grunt-can.webp",
    detailImage: "/media/grunt-studio.png",
    formats: [can, party, keg153050],
  },
  {
    slug: "general-10",
    name: "GENERÁL 10°",
    family: "lager",
    style: { sk: "Svetlý výčapný ležiak", en: "Pale draught lager" },
    summary: {
      sk: "Klasický svetlý výčapný ležiak.",
      en: "A classic pale draught lager.",
    },
    plato: "10°",
    abv: abv("4 %", "4%"),
    image: "/media/general-can.webp",
    formats: [can, party, keg153050],
  },
  {
    slug: "citra-12",
    name: "CITRA 12°",
    family: "lager",
    style: { sk: "American Hoppy Lager", en: "American hoppy lager" },
    summary: {
      sk: "Ležiak s americkým chmeľovým charakterom.",
      en: "A lager with an American hop character.",
    },
    plato: "12°",
    abv: abv("5 %", "5%"),
    image: "/media/citra-can.webp",
    detailImage: "/media/citra-studio.jpg",
    formats: [can, party, keg1530],
  },
  {
    slug: "nobel-12",
    name: "NOBEL 12°",
    family: "hop",
    style: { sk: "Session IPA", en: "Session IPA" },
    summary: {
      sk: "Session IPA pre priaznivcov chmeľových pív.",
      en: "A session IPA for people who like hoppy beers.",
    },
    plato: "12°",
    abv: abv("5 %", "5%"),
    image: "/media/nobel-can.webp",
    formats: [can, kegAny],
  },
  {
    slug: "patriot-14",
    name: "PATRIOT 14°",
    family: "hop",
    style: { sk: "India Pale Ale", en: "India Pale Ale" },
    summary: {
      sk: "India Pale Ale z dielne pivovaru General.",
      en: "An India pale ale from the Pivovar General brewhouse.",
    },
    plato: "14°",
    abv: abv("6,2 %", "6.2%"),
    image: "/media/patriot-can.webp",
    detailImage: "/media/patriot-studio.jpg",
    formats: [can, kegAny],
  },
  {
    slug: "big-lemonski-14",
    name: "BIG LEMONSKI 14°",
    family: "hop",
    style: { sk: "DDH Lemongrass IPA", en: "DDH lemongrass IPA" },
    summary: {
      sk: "IPA s citrónovou trávou a dvojitým chmelením za studena.",
      en: "An IPA with lemongrass and double dry hopping.",
    },
    plato: "14°",
    abv: abv("5,8 %", "5.8%"),
    image: "/media/big-lemonski-can.webp",
    formats: [can, party, keg1530],
  },
  {
    slug: "passion-fruit-10",
    name: "PASSION FRUIT 10°",
    family: "sour",
    style: { sk: "Ovocný kyseláč", en: "Fruited sour" },
    summary: {
      sk: "Ovocný kyseláč s marakujou.",
      en: "A fruited sour with passion fruit.",
    },
    plato: "10°",
    abv: abv("4 %", "4%"),
    image: "/media/passion-fruit-can.webp",
    formats: [can, party, kegAny],
  },
  {
    slug: "red-fruit-yuzu-12",
    name: "RED FRUIT & YUZU 12°",
    family: "hop",
    style: { sk: "Session IPA", en: "Session IPA" },
    summary: {
      sk: "Session IPA s červeným ovocím a yuzu.",
      en: "A session IPA with red fruit and yuzu.",
    },
    plato: "12°",
    abv: abv("5 %", "5%"),
    image: "/media/red-fruit-yuzu-can.webp",
    formats: [can, party, keg1530],
  },
  {
    slug: "chose-gose-10",
    name: "CHOSÉ GOSÉ 10°",
    family: "sour",
    style: { sk: "Fruited Sour Ale", en: "Fruited sour ale" },
    summary: {
      sk: "Ovocné kyslé pivo Chosé Gosé.",
      en: "Chosé Gosé, a fruited sour beer.",
    },
    plato: "10°",
    abv: abv("4 %", "4%"),
    image: "/media/chose-gose-can.webp",
    formats: [can, keg1530],
  },
  {
    slug: "one-pinacolada",
    name: "ONE PIŇACOLADA!",
    family: "hop",
    style: { sk: "Session IPA", en: "Session IPA" },
    summary: {
      sk: "Session IPA s ananásom a jemnými tónmi kokosu.",
      en: "A session IPA with pineapple and a light touch of coconut.",
    },
    plato: "12°",
    abv: abv("5 %", "5%"),
    image: "/media/one-pinacolada-can.webp",
    formats: [can, keg1530],
  },
  {
    slug: "pinacolada-sir",
    name: "PIŇACOLADA, SIR!",
    family: "hop",
    style: { sk: "Session IPA", en: "Session IPA" },
    summary: {
      sk: "Session IPA s ananásom a kokosom v party súdku.",
      en: "A session IPA with pineapple and coconut, in a party keg.",
    },
    plato: "11°",
    abv: abv("4,5 %", "4.5%"),
    image: "/media/pinacolada-sir-party.webp",
    formats: [party],
  },
  {
    slug: "rainbow-dragon-12",
    name: "RAINBOW DRAGON 12°",
    family: "hop",
    style: { sk: "Session IPA", en: "Session IPA" },
    summary: {
      sk: "Session IPA s dračím ovocím.",
      en: "A session IPA with dragon fruit.",
    },
    plato: "12°",
    abv: abv("5 %", "5%"),
    image: "/media/rainbow-dragon-can.webp",
    formats: [can, keg1530],
  },
  {
    slug: "pumpkin-queen",
    name: "PUMPKIN QUEEN",
    family: "hop",
    style: { sk: "Session IPA", en: "Session IPA" },
    summary: {
      sk: "Session IPA s tekvicou a zimným korením.",
      en: "A session IPA with pumpkin and winter spice.",
    },
    plato: "12°",
    abv: abv("5 %", "5%"),
    image: "/media/pumpkin-queen-can.webp",
    formats: [can, keg1530],
  },
  {
    slug: "betty",
    name: "BETTY",
    family: "none",
    style: { sk: "Nealkoholická IPA", en: "Non-alcoholic IPA" },
    summary: { sk: "Nealkoholická IPA Betty.", en: "Betty, a non-alcoholic IPA." },
    plato: null,
    abv: abv("max. 0,5 %", "max. 0.5%"),
    image: "/media/betty-can.webp",
    formats: [can, keg1530],
  },
  {
    slug: "pineapple-betty",
    name: "PINEAPPLE BETTY",
    family: "none",
    style: { sk: "Nealkoholická IPA", en: "Non-alcoholic IPA" },
    summary: {
      sk: "Nealkoholická IPA s ananásom.",
      en: "A non-alcoholic IPA with pineapple.",
    },
    plato: null,
    abv: abv("max. 0,5 %", "max. 0.5%"),
    image: "/media/pineapple-betty-can.webp",
    formats: [can, keg1530],
  },
  {
    slug: "little-lemonski",
    name: "LITTLE LEMONSKI",
    family: "none",
    style: { sk: "Nealko DDH IPA", en: "Non-alcoholic DDH IPA" },
    summary: {
      sk: "Nealkoholická verzia chmeľovej IPA Little Lemonski.",
      en: "The non-alcoholic version of the hoppy IPA Little Lemonski.",
    },
    plato: null,
    abv: null,
    image: "/media/little-lemonski-can.webp",
    formats: [can, kegAny],
  },
  {
    slug: "leziak-nealko",
    name: "LEŽIAK NEALKO",
    family: "none",
    style: { sk: "Nealkoholický ležiak", en: "Non-alcoholic lager" },
    summary: {
      sk: "Nealkoholický ležiak do vašej ponuky.",
      en: "A non-alcoholic lager for the list.",
    },
    plato: null,
    abv: null,
    image: "/media/nealko-leziak-keg.webp",
    formats: [kegAny],
  },
  {
    slug: "raspberry-coconut-cake",
    name: "RASPBERRY & COCONUT CAKE",
    family: "special",
    style: { sk: "Špeciál", en: "Speciality" },
    summary: {
      sk: "Špeciál Raspberry & Coconut Cake v sudovom balení.",
      en: "Raspberry & Coconut Cake, a speciality sold in kegs.",
    },
    plato: "14°",
    abv: abv("5,9 %", "5.9%"),
    image: "/media/raspberry-coconut-keg.webp",
    formats: [kegAny],
  },
];

export function getBeer(slug: string) {
  return beers.find((beer) => beer.slug === slug);
}
