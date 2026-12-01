import Link from "next/link";
import { BeerCard } from "@/components/BeerCard";
import { JsonLd } from "@/components/SiteFrame";
import { beers } from "@/content/beers";
import { posts } from "@/content/posts";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { localBusiness } from "@/lib/seo";
import { formatDate, locPath, place, shop, social, t, wholesaleMail } from "@/lib/site";

const featured = ["grunt-11", "citra-12", "patriot-14", "big-lemonski-14", "chose-gose-10", "betty"];

const breweryShots = [
  { src: "/media/flight.webp", altSk: "Pohár piva pred pivovarom General", altEn: "A glass of beer outside Pivovar General" },
  { src: "/media/tanks.webp", altSk: "Tanky v pivovare General", altEn: "Tanks at Pivovar General" },
  { src: "/media/vycap.webp", altSk: "Práca vo varni", altEn: "Work in the brewhouse" },
  { src: "/media/lauter.webp", altSk: "Scedzovanie v pivovare", altEn: "Lautering at the brewery" },
];

export function HomeView({ locale }: { locale: Locale }) {
  const picks = featured.flatMap((slug) => beers.filter((beer) => beer.slug === slug));
  const sk = locale === "sk";

  return (
    <>
      <JsonLd data={localBusiness()} />
      <section className="hero relative overflow-hidden bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/flight.webp" alt="" className="hero-flight absolute inset-0 h-full w-full object-cover object-[center_30%]" />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-end gap-8 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brand">
              {place.city} · {place.street}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.9] tracking-wide sm:text-7xl md:text-8xl">
              {sk ? "Pivo, ktoré letí." : "Beer that flies."}
              <span className="mt-3 block text-3xl font-medium tracking-normal opacity-80 sm:text-4xl">
                {sk ? "Remeselný pivovar z Bratislavy." : "A craft brewery from Bratislava."}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg opacity-80">
              {sk
                ? "Ležiaky, IPA aj kyseláče z Magnetovej. Predajňa je otvorená cez týždeň, sudy idú do podnikov, plechovky cez e-shop."
                : "Lagers, IPAs and sours from Magnetová. The shop is open on weekdays, kegs go to venues, cans go through the online shop."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={shop.home} className="lift bg-signal px-5 py-3 text-sm font-medium text-on-signal">
                {t(ui.shop, locale)}
              </a>
              <Link href={locPath(locale, "/piva")} className="lift border border-current/40 px-5 py-3 text-sm">
                {t(ui.beers, locale)}
              </Link>
            </div>
          </div>
          <div className="hero-can-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/citra-can.webp" alt={sk ? "Plechovka Citra 12°" : "Citra 12° can"} className="mx-auto max-h-[460px] w-auto" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3">
        <a href={shop.home} className="lift flex flex-col bg-signal p-6 text-on-signal">
          <p className="text-xs uppercase tracking-[0.18em] opacity-80">{t(ui.shop, locale)}</p>
          <h2 className="mt-2 font-display text-4xl">{sk ? "Objednajte si pohodlne." : "Order it without the trip."}</h2>
          <p className="mt-3 text-sm opacity-90">
            {sk ? "Plechovky, party súdky a sudy, aj s aktuálnou cenou." : "Cans, party kegs and kegs, with the current price."}
          </p>
        </a>
        <div className="lift border border-line bg-foam p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/glass.webp" alt={sk ? "Pohár General Pivo" : "General Pivo glass"} className="mx-auto h-36 w-auto" />
          <h2 className="mt-4 font-display text-4xl">{sk ? "Predajňa" : "The shop"}</h2>
          <p className="mt-2 text-sm">
            {place.street}, {place.postalCode} {place.city}
          </p>
          <p className="text-sm">{t(place.hours, locale)}</p>
          <a className="mt-3 inline-block text-sm text-brand" href={place.map}>
            {t(ui.map, locale)}
          </a>
        </div>
        <a href={wholesaleMail(locale)} className="lift block border border-line bg-foam p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-brand">{sk ? "Podnik" : "A venue"}</p>
          <h2 className="mt-2 font-display text-4xl">{sk ? "General na čap." : "General on tap."}</h2>
          <p className="mt-3 text-sm">
            {sk ? "Bary, reštaurácie aj pivotéky. Prvý krok je správa Tomášovi." : "Bars, restaurants and bottle shops. The first step is a note to Tomáš."}
          </p>
        </a>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div>
          <h2 className="font-display text-4xl tracking-wide sm:text-5xl">{sk ? "Ponuka, ktorá má mená." : "A list with names."}</h2>
          <Link href={locPath(locale, "/piva")} className="mt-2 inline-block text-sm text-brand underline">
            {t(ui.allBeers, locale)}
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((beer) => (
            <BeerCard key={beer.slug} beer={beer} locale={locale} />
          ))}
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/tanks.webp" alt={sk ? "Tanky v pivovare General v Bratislave" : "Tanks at Pivovar General in Bratislava"} className="lift w-full" />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand">{sk ? "Mesto a ľudia" : "The city and the people"}</p>
            <h2 className="mt-2 font-display text-4xl leading-none tracking-wide sm:text-5xl">
              {sk ? "Poctivé pivo, vlastnou cestou." : "Honest beer, their own way."}
            </h2>
            <p className="mt-4">
              {sk
                ? "Za pivovarom stojí Michal Kováč. Skúsenosť z bratislavského podniku 100 pív spojil s otcovým domácim varením. Meno General je pocta Štefánikovi."
                : "Michal Kováč is behind the brewery. He joined what he learned at the Bratislava bar 100 pív with his father’s homebrewing. The name General honours Štefánik."}
            </p>
            <ol className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {(sk
                ? ["2016 Prvé plány", "2018 Prvé várky", "2021 Plechovky", "2025 Nealko"]
                : ["2016 First plans", "2018 First batches", "2021 Cans", "2025 No-alcohol beers"]
              ).map((item) => (
                <li key={item} className="border-t border-ink pt-2">
                  {item}
                </li>
              ))}
            </ol>
            <Link href={locPath(locale, "/o-nas")} className="mt-6 inline-block text-sm text-brand underline">
              {t(ui.story, locale)}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl">{t(ui.instagram, locale)}</h2>
          <a className="text-sm text-brand" href={social.instagram}>
            {social.handle}
          </a>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {breweryShots.map((shot) => (
            <a key={shot.src} href={social.instagram} className="lift block overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={sk ? shot.altSk : shot.altEn} className="aspect-[4/5] w-full object-cover" />
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-display text-4xl">{sk ? "Zo života pivovaru" : "From the brewery"}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.slug} href={locPath(locale, `/blog/${post.slug}`)} className="lift border border-line bg-foam p-5">
              <p className="text-xs text-muted">{formatDate(post.date, locale)}</p>
              <h3 className="mt-2 font-display text-3xl leading-none">{t(post.title, locale)}</h3>
              <p className="mt-3 text-sm">{t(post.description, locale)}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
