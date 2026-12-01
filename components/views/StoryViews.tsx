import Link from "next/link";
import { Logo } from "@/components/BrandMark";
import { KegRange } from "@/components/KegRange";
import { NextStop } from "@/components/NextStop";
import { JsonLd } from "@/components/SiteFrame";
import { VisitPanel } from "@/components/VisitPanel";
import { faq } from "@/content/faq";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { localBusiness } from "@/lib/seo";
import { locPath, place, shop, social, t, wholesaleMail } from "@/lib/site";

export function AboutView({ locale }: { locale: Locale }) {
  const sk = locale === "sk";
  const steps = sk
    ? [
        { year: "2016", text: "Prvé plány pivovaru.", href: "" },
        { year: "2018", text: "Prvé várky a testovacia prevádzka.", href: "" },
        { year: "2021", text: "Pivo v plechovkách.", href: "/piva" },
        { year: "2025", text: "Varenie nealkoholických pív.", href: "/piva#none" },
      ]
    : [
        { year: "2016", text: "The first plans for the brewery.", href: "" },
        { year: "2018", text: "The first batches and a trial run.", href: "" },
        { year: "2021", text: "Beer in cans.", href: "/piva" },
        { year: "2025", text: "Brewing non-alcoholic beers.", href: "/piva#none" },
      ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-brand">{sk ? "O nás" : "About"}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl leading-none tracking-wide sm:text-6xl">
        {sk ? "Otec domovarník, syn a meno po Štefánikovi." : "A homebrewing father, a son, and a brewery named for Štefánik."}
      </h1>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p>
            {sk
              ? "Prípravy pivovaru sa začali v roku 2016. O dva roky neskôr sa rozbehla testovacia prevádzka. Meno General je pocta Milanovi Rastislavovi Štefánikovi."
              : "Work on the brewery started in 2016. Two years later the trial brewery was running. The name General honours Milan Rastislav Štefánik."}
          </p>
          <p>
            {sk
              ? "Michal Kováč o vlastnom pivovare sníval dlho predtým, než vznikol General. Skúsenosti z bratislavského podniku 100 pív spojil s nadšením svojho otca pre domáce varenie. Otcove pivá spočiatku hodnotil ako prísny kritik. Postupne ho presvedčili natoľko, že mu navrhol spoločný projekt."
              : "Michal Kováč had wanted his own brewery long before General existed. He joined his experience from the Bratislava bar 100 pív with his father’s enthusiasm for homebrewing. At first he was a strict critic of his father’s beers. They won him over, and he proposed they build the brewery together."}
          </p>
          <p>
            {sk
              ? "Od začiatku chceli spojiť remeselné ležiaky s priestorom na pivné experimenty. Pivovar stojí na Magnetovej 13 v Bratislave."
              : "From the start they wanted craft lagers and room for experiments. The brewery stands at Magnetová 13 in Bratislava."}
          </p>
          <p>
            <a className="underline" href={place.interview}>
              {sk ? "Rozhovor na opive.sk" : "Interview on opive.sk"}
            </a>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/vycap.webp" alt={sk ? "Práca vo varni pivovaru General" : "Work in the Pivovar General brewhouse"} className="pop w-full" />
      </div>
      <div className="mt-12 flex justify-center">
        <Logo surface="paper" />
      </div>
      <ol className="mt-12 grid gap-4 sm:grid-cols-4">
        {steps.map((step) => (
          <li key={step.year} className="border-t-2 border-brand pt-3">
            {step.href ? (
              <Link href={locPath(locale, step.href)} className="block min-h-11 hover:text-brand">
                <p className="font-display text-4xl underline decoration-brand">{step.year}</p>
                <p className="mt-2 text-sm">{step.text}</p>
              </Link>
            ) : (
              <>
                <p className="font-display text-4xl">{step.year}</p>
                <p className="mt-2 text-sm">{step.text}</p>
              </>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {(sk
          ? [
              ["Suroviny", "Od prvého zrnka sa začína chuť, na ktorej záleží."],
              ["Zvedavosť", "Klasické ležiaky aj priestor pre nové pivné nápady."],
              ["Remeslo", "Pozornosť patrí každej fáze aj každej várke."],
            ]
          : [
              ["Ingredients", "Flavour starts with the first grain."],
              ["Curiosity", "Classic lagers, and room for a new idea."],
              ["Craft", "Attention belongs to every step and every batch."],
            ]
        ).map(([title, text]) => (
          <section key={title} className="lift bg-foam p-5">
            <h2 className="font-display text-3xl">{title}</h2>
            <p className="mt-2 text-sm">{text}</p>
          </section>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/lauter.webp" alt={sk ? "Scedzovanie v pivovare General" : "Lautering at Pivovar General"} className="pop mt-10 w-full" />
      <NextStop
        locale={locale}
        links={[
          { href: "/piva", label: t(ui.allBeers, locale) },
          { href: "/kontakt", label: sk ? "Predajňa na Magnetovej" : "The shop on Magnetová" },
        ]}
      />
    </article>
  );
}

export function ContactView({ locale }: { locale: Locale }) {
  const sk = locale === "sk";
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <JsonLd data={localBusiness()} />
      <h1 className="font-display text-4xl leading-none sm:text-6xl">{sk ? "Kontakt" : "Contact"}</h1>
      <p className="mt-4 max-w-2xl">
        {sk
          ? "Či vyberáte pivo na doma, hľadáte partnera pre podnik alebo máte otázku, ozvite sa. Predajňa je na Magnetovej, faktúry idú na Lidickú."
          : "Whether you are buying beer for home, looking for a partner for your venue, or you have a question, get in touch. The shop is on Magnetová. Invoices go to Lidická."}
      </p>
      <VisitPanel locale={locale} layout="feature" />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <section className="lift border border-line bg-foam p-5">
          <h2 className="font-display text-3xl">{sk ? "Predajňa" : "Shop"}</h2>
          <p className="mt-3">
            {place.street}
            <br />
            {place.postalCode} {place.city}
          </p>
          <p className="mt-2">{t(place.hours, locale)}</p>
          <a className="mt-4 inline-block text-brand" href={place.map}>
            {sk ? "Mapa" : "Map"}
          </a>
        </section>
        <section className="lift border border-line bg-foam p-5">
          <h2 className="font-display text-3xl">{sk ? "Ľudia" : "People"}</h2>
          <p className="mt-3 text-sm text-muted">{sk ? "Obchod, Tomáš" : "Sales, Tomáš"}</p>
          <a className="mt-1 block" href={`tel:${place.phone}`}>
            {place.phoneDisplay}
          </a>
          <a className="mt-1 block" href={`mailto:${place.salesEmail}`}>
            {place.salesEmail}
          </a>
          <p className="mt-3 text-sm text-muted">
            {sk ? "Výroba: " : "Brewery: "}
            <a href={`mailto:${place.breweryEmail}`}>{place.breweryEmail}</a>
          </p>
          <a className="mt-4 inline-block text-brand" href={social.instagram}>
            {social.handle}
          </a>
        </section>
        <section className="lift border border-line bg-foam p-5">
          <h2 className="font-display text-3xl">{sk ? "Faktúra" : "Invoice"}</h2>
          <p className="mt-3">
            {place.company}
            <br />
            {place.billingStreet}
            <br />
            {place.billingPostalCode} {place.billingCity}
          </p>
          <p className="mt-3 text-sm">
            IČO {place.ico}
            <br />
            DIČ {place.dic}
            <br />
            IČ DPH {place.vat}
          </p>
        </section>
      </div>
    </div>
  );
}

export function WholesaleView({ locale }: { locale: Locale }) {
  const sk = locale === "sk";
  const steps = sk
    ? [
        ["Ozvite sa", "Napíšte názov a mesto prevádzky, čo hľadáte a či vás zaujíma čapované alebo balené pivo."],
        ["Vyberieme pivá", "Predstavíme ponuku, dohodneme vzorky a prejdeme balenia aj odber."],
        ["Objednávate v e-shope", "Po potvrdení veľkoobchodnej registrácie idú objednávky cez účet v e-shope."],
      ]
    : [
        ["Write to us", "Send the venue name and city, what you are looking for, and whether you want draught or packaged beer."],
        ["We pick the beers", "We walk through the range, arrange samples and talk through packs and volume."],
        ["You order in the shop", "After the wholesale account is confirmed, orders go through the shop."],
      ];
  const venues = sk
    ? [
        ["Pivárne a bary", "Ležiak ako pevný bod alebo miesto na výčape pre IPA a ovocné špeciály."],
        ["Reštaurácie a bistrá", "Pivo k jedlu aj k posedeniu po práci, vrátane nealka."],
        ["Pivotéky a predajne", "Plechovky pre ľudí, ktorí skúšajú, aj pre tých, čo sa vracajú po svoj ležiak."],
      ]
    : [
        ["Beer bars", "A lager as the anchor, or tap space for an IPA and a fruited special."],
        ["Restaurants and bistros", "Beer with food and after work, including no-alcohol options."],
        ["Bottle shops", "Cans for people who explore, and for people who come back for their lager."],
      ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-brand">{sk ? "Veľkoobchod" : "Wholesale"}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl leading-none sm:text-6xl">
        {sk ? "General vo vašom podniku." : "General in your venue."}
      </h1>
      <p className="mt-4 max-w-2xl">
        {sk
          ? "Máte piváreň, bar, reštauráciu alebo predajňu? Od prvého výberu pív po objednávanie cez veľkoobchodný účet."
          : "Running a beer bar, a restaurant or a shop? From the first beer choice to ordering on a wholesale account."}
      </p>
      <a href={wholesaleMail(locale)} className="lift mt-6 inline-block bg-signal px-5 py-3 text-sm text-on-signal">
        {sk ? "Napísať Tomášovi" : "Email Tomáš"}
      </a>
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map(([title, text], index) => (
          <li key={title} className="lift border border-line p-5">
            <p className="font-display text-5xl text-brand">0{index + 1}</p>
            <h2 className="mt-2 font-display text-3xl">{title}</h2>
            <p className="mt-2 text-sm">{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/keg-hero.webp" alt={sk ? "Sud Pivovar General" : "A Pivovar General keg"} className="pop w-full bg-[#efe4d2] object-contain" />
        <div className="space-y-4">
          {venues.map(([title, text]) => (
            <section key={title}>
              <h2 className="font-display text-3xl">{title}</h2>
              <p className="text-sm">{text}</p>
            </section>
          ))}
          <p className="text-sm">
            {sk
              ? "Na výčap idú KEG sudy, podľa piva aj 15 a 30 litrov. Do predaja plechovky, klasické aj nealkoholické."
              : "Kegs for the tap, in 15 and 30 litres where that beer is sold that way. Packaged sales mean cans, classic and non-alcoholic."}
          </p>
          <a className="inline-flex min-h-11 items-center text-sm underline" href={shop.keg}>
            {sk ? "Sudy v e-shope" : "Kegs in the shop"}
          </a>
        </div>
      </div>
      <KegRange locale={locale} />
    </article>
  );
}

export function FaqView({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl leading-none sm:text-6xl">{locale === "sk" ? "Otázky od výčapu." : "Questions from the bar."}</h1>
      <p className="mt-4">
        {locale === "sk"
          ? "Krátko, bez omáčky a len o tom, čo pivovar naozaj robí."
          : "Short, and only about what the brewery actually does."}
      </p>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.question.sk} open className="py-4">
            <summary className="cursor-pointer font-display text-2xl">{t(item.question, locale)}</summary>
            <p className="mt-2">{t(item.answer, locale)}</p>
          </details>
        ))}
      </div>
      <p className="mt-6 text-sm">
        <Link className="underline" href={locPath(locale, "/kontakt")}>
          {locale === "sk" ? "Nenašli ste odpoveď? Napíšte nám." : "Still stuck? Write to us."}
        </Link>
      </p>
    </div>
  );
}

