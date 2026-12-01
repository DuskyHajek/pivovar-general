import Link from "next/link";
import { notFound } from "next/navigation";
import { BeerCard, ShopLinks } from "@/components/BeerCard";
import { FamilyBar } from "@/components/FamilyBar";
import { NextStop } from "@/components/NextStop";
import { JsonLd } from "@/components/SiteFrame";
import { VisitPanel } from "@/components/VisitPanel";
import { beers, familyOrder, getBeer, pexesoSlugs } from "@/content/beers";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { productSchema } from "@/lib/seo";
import { locPath, t } from "@/lib/site";

export function BeersView({ locale }: { locale: Locale }) {
  const sk = locale === "sk";
  const pexesoCans = pexesoSlugs.flatMap((slug) => beers.filter((beer) => beer.slug === slug)).slice(0, 4);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-brand">Bratislava</p>
      <h1 className="mt-2 font-display text-5xl leading-none tracking-wide sm:text-6xl">{sk ? "Naše pivá." : "Our beers."}</h1>
      <p className="mt-4 max-w-2xl">
        {sk
          ? "Každé pivo má vlastnú stránku. Pri ňom je len to, čo pivovar zverejnil: štýl, stupne, alkohol a balenie. Cena je v e-shope."
          : "Each beer has its own page. It shows only what the brewery has published: style, gravity, alcohol and pack. The price lives in the shop."}
      </p>
      <Link
        href={locPath(locale, "/pexeso")}
        className="pop mt-8 flex flex-col gap-4 border border-ink bg-header p-4 text-on-header sm:flex-row sm:items-center"
      >
        <span className="flex shrink-0">
          {pexesoCans.map((beer, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={beer.slug}
              src={beer.image}
              alt=""
              className={`h-16 w-12 bg-[#efe4d2] object-contain p-1 sm:h-20 sm:w-14 ${index > 0 ? "-ml-3" : ""}`}
            />
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs uppercase tracking-[0.18em] text-mark">{t(ui.pexesoKicker, locale)}</span>
          <span className="mt-1 block font-display text-4xl leading-none">{t(ui.pexeso, locale)}</span>
          <span className="mt-2 block text-sm">{t(ui.pexesoPromo, locale)}</span>
        </span>
        <span className="inline-flex min-h-11 w-full items-center justify-center bg-signal px-5 text-sm font-medium text-on-signal sm:w-auto sm:shrink-0">
          {t(ui.pexesoPlay, locale)}
        </span>
      </Link>
      <div className="sticky z-30 mt-8" style={{ top: "var(--header-h, 9rem)" }}>
        <FamilyBar locale={locale} />
      </div>
      {familyOrder.map((family) => {
        const group = beers.filter((beer) => beer.family === family);
        if (group.length === 0) return null;
        return (
          <section
            key={family}
            id={family}
            className="mt-12"
            style={{ scrollMarginTop: "calc(var(--header-h, 9rem) + var(--family-bar-h, 4rem) + 0.75rem)" }}
          >
            <h2 className="font-display text-4xl">{t(ui.families[family], locale)}</h2>
            <p className="mt-2 max-w-2xl text-sm">{t(ui.familyLead[family], locale)}</p>
            <div className="mt-5 grid md:grid-cols-2 md:gap-x-10">
              {group.map((beer) => (
                <BeerCard key={beer.slug} beer={beer} locale={locale} variant="board" />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function BeerView({ locale, slug }: { locale: Locale; slug: string }) {
  const beer = getBeer(slug);
  if (!beer) notFound();
  const schema = productSchema(locale, slug);
  const related = beers.filter((item) => item.family === beer.family && item.slug !== beer.slug).slice(0, 3);
  const sk = locale === "sk";
  const hasKeg = beer.formats.some((format) => format.kind === "keg");
  const stops = [
    ...(beer.family === "lager" || beer.family === "hop" ? [{ href: "/blog/leziak-alebo-ipa", label: t(ui.lagerOrIpa, locale) }] : []),
    ...(hasKeg ? [{ href: "/velkoobchod", label: t(ui.wholesale, locale) }] : []),
    { href: "/piva", label: t(ui.allBeers, locale) },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-12">
      {schema ? <JsonLd data={schema} /> : null}
      <p className="text-xs uppercase tracking-[0.2em] text-brand">{t(beer.style, locale)}</p>
      <div className="mt-4 grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className={beer.detailImage ? "lift self-start bg-foam" : "lift self-start bg-[#efe4d2]"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beer.detailImage ?? beer.image}
            alt={beer.name}
            className={beer.detailImage ? "mx-auto max-h-[520px] w-full object-contain" : "mx-auto max-h-[520px] w-full object-contain p-6"}
          />
        </div>
        <div>
          <h1 className="font-display text-4xl leading-none tracking-wide sm:text-6xl md:text-7xl">{beer.name}</h1>
          <p className="mt-4 text-lg">{t(beer.summary, locale)}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-muted">{t(ui.style, locale)}</dt>
              <dd className="mt-1">{t(beer.style, locale)}</dd>
            </div>
            {beer.plato ? (
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">{t(ui.plato, locale)}</dt>
                <dd className="mt-1 font-display text-3xl leading-none">{beer.plato}</dd>
              </div>
            ) : null}
            {beer.abv ? (
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">{t(ui.abv, locale)}</dt>
                <dd className="mt-1 font-display text-3xl leading-none">{t(beer.abv, locale)}</dd>
              </div>
            ) : null}
          </dl>
          <h2 className="mt-8 font-display text-3xl">{t(ui.packs, locale)}</h2>
          <div className="mt-3">
            <ShopLinks beer={beer} locale={locale} />
          </div>
          <VisitPanel locale={locale} layout="line" />
          <p className="mt-4 text-sm text-muted">
            {sk
              ? "Chuťový profil a IBU pivovar na webe zatiaľ neuvádza. Cenu a sklad nájdete v e-shope."
              : "The brewery has not published a tasting note or IBU for this beer yet. Price and stock are in the shop."}
          </p>
        </div>
      </div>
      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-4xl">{t(ui.related, locale)}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <BeerCard key={item.slug} beer={item} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}
      <NextStop locale={locale} links={stops} />
    </article>
  );
}
