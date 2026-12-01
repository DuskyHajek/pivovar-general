import type { Metadata } from "next";
import { beers, getBeer } from "@/content/beers";
import { getPost } from "@/content/posts";
import type { Locale } from "@/content/types";
import { locPath, place, shop, siteUrl, t } from "@/lib/site";

const titles = {
  sk: "Pivovar General",
  en: "Pivovar General",
};

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  image = "/media/tanks.webp",
): Metadata {
  const canonical = locPath(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "sk-SK": path,
        en: locPath("en", path),
        "x-default": path,
      },
    },
    openGraph: {
      title: `${title} · ${titles[locale]}`,
      description,
      url: canonical,
      locale: locale === "sk" ? "sk_SK" : "en_GB",
      type: "website",
      siteName: "Pivovar General",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function localBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": ["Brewery", "LocalBusiness"],
    name: place.name,
    url: siteUrl,
    image: `${siteUrl}/media/tanks.webp`,
    telephone: place.phone,
    email: place.salesEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: place.street,
      postalCode: place.postalCode,
      addressLocality: place.city,
      addressCountry: place.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    makesOffer: {
      "@type": "Offer",
      url: shop.home,
      description: "E-shop generalshop.sk",
    },
  };
}

export function productSchema(locale: Locale, slug: string) {
  const beer = getBeer(slug);
  if (!beer) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: beer.name,
    description: t(beer.summary, locale),
    image: `${siteUrl}${beer.image}`,
    brand: { "@type": "Brand", name: place.name },
    category: t(beer.style, locale),
    url: `${siteUrl}${locPath(locale, `/piva/${beer.slug}`)}`,
  };
}

export function articleSchema(locale: Locale, slug: string) {
  const post = getPost(slug);
  if (!post) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t(post.title, locale),
    description: t(post.description, locale),
    datePublished: post.date,
    image: `${siteUrl}${post.image}`,
    author: { "@type": "Organization", name: place.name },
    publisher: { "@type": "Organization", name: place.name },
    inLanguage: locale === "sk" ? "sk-SK" : "en",
    mainEntityOfPage: `${siteUrl}${locPath(locale, `/blog/${post.slug}`)}`,
  };
}

export function beerMetadata(locale: Locale, slug: string): Metadata {
  const beer = getBeer(slug);
  if (!beer) return {};
  const description =
    locale === "sk"
      ? `${beer.name}: ${t(beer.style, locale)}. ${t(beer.summary, locale)} Remeselný pivovar General, Bratislava.`
      : `${beer.name}: ${t(beer.style, locale)}. ${t(beer.summary, locale)} Pivovar General, a craft brewery in Bratislava.`;
  return pageMetadata(locale, `/piva/${slug}`, beer.name, description, beer.image);
}

export function postMetadata(locale: Locale, slug: string): Metadata {
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata(locale, `/blog/${slug}`, t(post.title, locale), t(post.description, locale), post.image);
}

export const staticPaths = ["/", "/piva", "/o-nas", "/kontakt", "/velkoobchod", "/faq", "/blog", "/pexeso", "/ochrana-sukromia"];

export function allPaths() {
  return [
    ...staticPaths,
    ...beers.map((beer) => `/piva/${beer.slug}`),
    ...["leziak-alebo-ipa", "co-je-remeselne-pivo"].map((slug) => `/blog/${slug}`),
  ];
}
