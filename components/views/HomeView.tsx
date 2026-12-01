import Link from "next/link";
import { Plane } from "@/components/BrandMark";
import { BeerCard } from "@/components/BeerCard";
import { JsonLd } from "@/components/SiteFrame";
import { beers } from "@/content/beers";
import { posts } from "@/content/posts";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { localBusiness } from "@/lib/seo";
import { formatDate, locPath, place, shop, social, t, wholesaleMail } from "@/lib/site";

const featured = ["grunt-11", "citra-12", "patriot-14", "big-lemonski-14", "chose-gose-10", "betty"];
const promoSlugs = ["grunt-11", "patriot-14", "chose-gose-10", "betty"];

const breweryShots = [
  { src: "/media/flight.webp", altSk: "Pohár piva pred pivovarom General", altEn: "A glass of beer outside Pivovar General" },
  { src: "/media/tanks.webp", altSk: "Tanky v pivovare General", altEn: "Tanks at Pivovar General" },
  { src: "/media/vycap.webp", altSk: "Práca vo varni", altEn: "Work in the brewhouse" },
  { src: "/media/lauter.webp", altSk: "Scedzovanie v pivovare", altEn: "Lautering at the brewery" },
];

export function HomeView({ locale }: { locale: Locale }) {
  const picks = featured.flatMap((slug) => beers.filter((beer) => beer.slug === slug));
  const promoCans = promoSlugs.flatMap((slug) => beers.filter((beer) => beer.slug === slug));
  const sk = locale === "sk";

  return (
    <>
      <JsonLd data={localBusiness()} />
      <section className="home-hero bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-[0.9fr_1.1fr] md:py-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/hero-city.jpg"
            alt={sk ? "Ilustrácia Bratislavy s pivovarom, hradom a lietadlom" : "Illustration of Bratislava with the brewery, the castle and a plane"}
            className="lift order-1 aspect-[4/3] w-full object-cover md:order-2 md:aspect-[5/4]"
            style={{ objectPosition: "100% 42%" }}
          />
          <div className="home-hero-copy order-2 md:order-1">
            <Plane className="mb-3 h-7 w-10 -rotate-6 text-brand" />
            <p className="text-xs uppercase tracking-[0.22em] text-brand">
              {place.city} · {place.street}
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.92] sm:text-6xl md:text-7xl">
              {sk ? "Pivo, ktoré letí." : "Beer that flies."}
              <span className="mt-3 block text-2xl font-medium tracking-normal text-muted sm:text-3xl">
                {sk ? "Remeselný pivovar z Bratislavy." : "A craft brewery from Bratislava."}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg">
              {sk
                ? "Ležiaky, IPA aj kyseláče z Magnetovej. Predajňa je otvorená v pracovné dni, sudy idú do podnikov, plechovky cez e-shop."
                : "Lagers, IPAs and sours from Magnetová. The shop is open on weekdays, kegs go to venues, cans go through the online shop."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={shop.home} className="home-hero-cta-primary lift bg-signal px-5 py-3 text-sm font-medium text-on-signal">
                {t(ui.shop, locale)}
              </a>
              <Link href={locPath(locale, "/piva")} className="home-hero-cta-secondary lift border border-line px-5 py-3 text-sm">
                {t(ui.beers, locale)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-stretch gap-4 px-4 pb-12 md:grid-cols-[0.9fr_1.1fr]">
        <div className="pop lift relative min-h-56 overflow-hidden sm:min-h-72 md:min-h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/flight.webp"
            alt={sk ? "Pohár piva pred pivovarom General" : "A glass of beer outside Pivovar General"}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "62% 28%" }}
          />
        </div>
        <div className="grid gap-3">
          {[
            {
              href: shop.home,
              kicker: t(ui.shop, locale),
              title: sk ? "Objednajte v e-shope." : "Order from the shop.",
              text: sk ? "Plechovky, party súdky a sudy. Aktuálna cena je tam." : "Cans, party kegs and kegs. The current price is there.",
              action: sk ? "Otvoriť e-shop" : "Open the shop",
            },
            {
              href: place.map,
              kicker: sk ? "Predajňa" : "The shop",
              title: sk ? "Príďte na Magnetovú." : "Come to Magnetová.",
              text: `${place.street}, ${place.postalCode} ${place.city} · ${t(place.hours, locale)}`,
              action: t(ui.map, locale),
            },
            {
              href: wholesaleMail(locale),
              kicker: sk ? "Podnik" : "A venue",
              title: sk ? "General na čape." : "General on tap.",
              text: sk ? "Bary, reštaurácie aj pivotéky. Veľkoobchod má na starosti Tomáš." : "Bars, restaurants and bottle shops. Tomáš handles wholesale.",
              action: sk ? "Napísať Tomášovi" : "Email Tomáš",
            },
          ].map((way) => (
            <a key={way.href} href={way.href} className="pop flex flex-col gap-3 border border-line bg-foam p-4 sm:flex-row sm:items-center">
              <span className="min-w-0 flex-1">
                <span className="block text-xs uppercase tracking-[0.18em] text-brand">{way.kicker}</span>
                <span className="mt-1 block font-display text-2xl leading-none sm:text-3xl">{way.title}</span>
                <span className="mt-2 block text-sm">{way.text}</span>
              </span>
              <span className="inline-flex min-h-11 w-full items-center justify-center border border-ink px-4 text-sm sm:w-44 sm:shrink-0">{way.action}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div>
          <h2 className="font-display text-4xl tracking-wide sm:text-5xl">{sk ? "Každé pivo má meno." : "Every beer has a name."}</h2>
          <Link href={locPath(locale, "/piva")} className="mt-2 inline-flex min-h-11 items-center text-sm text-brand underline">
            {t(ui.allBeers, locale)}
          </Link>
        </div>
        <Link
          href={locPath(locale, "/pexeso")}
          className="pop mt-6 flex flex-col gap-4 border border-ink bg-header p-4 text-on-header sm:flex-row sm:items-center"
        >
          <span className="flex shrink-0">
            {promoCans.map((beer, index) => (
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
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((beer) => (
            <BeerCard key={beer.slug} beer={beer} locale={locale} />
          ))}
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/tanks.webp" alt={sk ? "Tanky v pivovare General v Bratislave" : "Tanks at Pivovar General in Bratislava"} className="pop lift w-full" />
          <div className="relative">
            <Plane ghost className="pointer-events-none absolute -right-2 top-0 hidden h-40 w-60 md:block lg:h-48 lg:w-72" />
            <p className="text-xs uppercase tracking-[0.2em] text-brand">{sk ? "Mesto a ľudia" : "The city and the people"}</p>
            <h2 className="mt-2 font-display text-4xl leading-none tracking-wide sm:text-5xl">
              {sk ? "Od otcovho domáceho varenia po pivovar na Magnetovej." : "From a father’s homebrew to a brewery on Magnetová."}
            </h2>
            <p className="mt-4">
              {sk
                ? "Michal Kováč spojil skúsenosť z bratislavského podniku 100 pív s otcovým domácim varením. Meno General je pocta Milanovi Rastislavovi Štefánikovi, generálovi a letcovi."
                : "Michal Kováč brought what he learned at the Bratislava bar 100 pív together with his father’s homebrewing. The name General honours Milan Rastislav Štefánik, a general and an aviator."}
            </p>
            <ol className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {(sk
                ? [
                    { label: "2016 Prvé plány", href: "" },
                    { label: "2018 Prvé várky", href: "" },
                    { label: "2021 Plechovky", href: "/piva" },
                    { label: "2025 Nealko", href: "/piva#none" },
                  ]
                : [
                    { label: "2016 First plans", href: "" },
                    { label: "2018 First batches", href: "" },
                    { label: "2021 Cans", href: "/piva" },
                    { label: "2025 No-alcohol beers", href: "/piva#none" },
                  ]
              ).map((item) => (
                <li key={item.label} className="border-t border-ink pt-2">
                  {item.href ? (
                    <Link href={locPath(locale, item.href)} className="inline-flex min-h-11 items-center underline decoration-brand">
                      {item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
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
            <a key={shot.src} href={social.instagram} className="pop lift block overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={sk ? shot.altSk : shot.altEn} className="aspect-[4/5] w-full object-cover" />
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="font-display text-4xl">{sk ? "O pive" : "On beer"}</h2>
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
