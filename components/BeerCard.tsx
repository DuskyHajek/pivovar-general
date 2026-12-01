import Link from "next/link";
import { ui } from "@/content/ui";
import type { Beer, Locale } from "@/content/types";
import { locPath, shop, t } from "@/lib/site";

const shopUrl = { can: shop.can, party: shop.party, keg: shop.keg };

function Facts({ beer, locale, size }: { beer: Beer; locale: Locale; size: string }) {
  if (!beer.plato && !beer.abv) return null;
  return (
    <dl className="flex gap-6">
      {beer.plato ? (
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">{t(ui.plato, locale)}</dt>
          <dd className={`font-display leading-none ${size}`}>{beer.plato}</dd>
        </div>
      ) : null}
      {beer.abv ? (
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">{t(ui.abv, locale)}</dt>
          <dd className={`font-display leading-none ${size}`}>{t(beer.abv, locale)}</dd>
        </div>
      ) : null}
    </dl>
  );
}

export function BeerCard({ beer, locale, variant = "card" }: { beer: Beer; locale: Locale; variant?: "card" | "board" }) {
  if (variant === "board") {
    return (
      <Link
        href={locPath(locale, `/piva/${beer.slug}`)}
        className="pop flex min-h-11 flex-col gap-3 border-t border-ink py-4 lg:flex-row lg:items-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={beer.image} alt="" className="h-24 w-20 shrink-0 bg-[#efe4d2] object-contain p-1" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-3xl leading-none tracking-wide break-words">{beer.name}</span>
          <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-muted">{t(beer.style, locale)}</span>
        </span>
        <Facts beer={beer} locale={locale} size="text-4xl" />
      </Link>
    );
  }

  return (
    <article className="pop lift flex flex-col border border-line bg-foam transition-colors hover:border-brand">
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
        <div className="mt-3">
          <Facts beer={beer} locale={locale} size="text-2xl" />
        </div>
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
            className="flex min-h-11 flex-col justify-center border border-ink px-3 py-3 hover:bg-ink hover:text-paper"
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
