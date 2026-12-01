import type { Copy, Locale } from "@/content/types";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const shop = {
  home: "https://www.generalshop.sk/",
  can: "https://www.generalshop.sk/plechovky/",
  party: "https://www.generalshop.sk/party-sudky/",
  keg: "https://www.generalshop.sk/sudy/",
} as const;

export const social = {
  instagram: "https://www.instagram.com/pivovar_general/",
  handle: "@pivovar_general",
} as const;

export const place = {
  name: "Pivovar General",
  street: "Magnetová 13",
  postalCode: "831 04",
  city: "Bratislava",
  country: "SK",
  hours: { sk: "Po–Pia 9:00–17:00", en: "Mon–Fri 9:00–17:00" } satisfies Copy,
  phoneDisplay: "0917 442 693",
  phone: "+421917442693",
  salesEmail: "obchod@pivovargeneral.sk",
  breweryEmail: "pivovar@pivovargeneral.sk",
  map: "https://www.google.com/maps/search/?api=1&query=Magnetov%C3%A1%2013%2C%20831%2004%20Bratislava",
  company: "YVATRADE PLUS, s.r.o.",
  billingStreet: "Lidická 25",
  billingPostalCode: "821 04",
  billingCity: "Bratislava",
  ico: "35907193",
  dic: "2021900045",
  vat: "SK2021900045",
  interview: "https://opive.sk/otvorili-general-kapacitne-najvacsi-pivovar-v-bratislave/",
};

export function t(copy: Copy, locale: Locale) {
  return copy[locale];
}

export function locPath(locale: Locale, path: string) {
  if (locale === "sk") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "sk" ? "en" : "sk";
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function formatDate(iso: string, locale: Locale) {
  const [year, month, day] = iso.split("-").map(Number);
  if (locale === "sk") return `${day}. ${month}. ${year}`;
  return `${day} ${months[month - 1]} ${year}`;
}

export function wholesaleMail(locale: Locale) {
  const subject = locale === "sk" ? "Veľkoobchod — Pivovar General" : "Wholesale — Pivovar General";
  const body =
    locale === "sk"
      ? "Názov podniku:\nMesto:\nZaujíma nás: čapované / balené\n"
      : "Venue name:\nCity:\nInterested in: draught / packaged\n";
  return `mailto:${place.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
