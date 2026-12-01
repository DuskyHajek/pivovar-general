import Link from "next/link";
import type { Beer, Locale } from "@/content/types";
import { locPath, shop, t } from "@/lib/site";

const shopUrl = { can: shop.can, party: shop.party, keg: shop.keg };

export function BeerCard({ beer, locale }: { beer: Beer; locale: Locale }) {
  return (
    <article className="lift flex flex-col border border-line bg-foam transition-colors hover:border-brand">
      <Link href={locPath(locale, `/piva/${beer.slug}`)} className="block bg-[#efe4d2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={beer.image} alt={beer.name} className="mx-auto h-64 w-full object-contain p-4" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{t(beer.style, locale)}</p>
        <h2 className="mt-1 font-display text-3xl leading-none tracking-wide break-words">
          <Link href={locPath(locale, `/piva/${beer.slug}`)}>{beer.name}</Link>
        </h2>
        <p className="mt-2 flex-1 text-sm">{t(beer.summary, locale)}</p>
        <p className="mt-3 text-sm text-muted">
          {[beer.plato, beer.abv ? t(beer.abv, locale) : null].filter(Boolean).join(" · ")}
        </p>
      </div>
    </article>
  );
}

export function ShopLinks({ beer, locale }: { beer: Beer; locale: Locale }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {beer.formats.map((format) => (
        <li key={format.kind + format.label.sk}>
          <a
            href={shopUrl[format.kind]}
            className="block border border-ink px-3 py-3 hover:bg-ink hover:text-paper"
          >
            <span className="block text-xs uppercase tracking-[0.14em] text-brand">
              {locale === "sk" ? "E-shop" : "Shop"}
            </span>
            {t(format.label, locale)}
          </a>
        </li>
      ))}
    </ul>
  );
}
