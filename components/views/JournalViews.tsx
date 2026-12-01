import Link from "next/link";
import { notFound } from "next/navigation";
import { NextStop } from "@/components/NextStop";
import { JsonLd } from "@/components/SiteFrame";
import { getPost, posts } from "@/content/posts";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { articleSchema } from "@/lib/seo";
import { formatDate, locPath, place, t } from "@/lib/site";

export function BlogView({ locale }: { locale: Locale }) {
  const sk = locale === "sk";
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl leading-none sm:text-6xl">{sk ? "Zo života pivovaru." : "From the brewery."}</h1>
      <p className="mt-4 max-w-2xl">
        {sk ? "Pivné štýly a pohľad do remesla." : "Beer styles and a look at the craft."}
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.slug} href={locPath(locale, `/blog/${post.slug}`)} className="lift block overflow-hidden border border-line bg-foam">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt="" className="h-56 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs text-muted">{formatDate(post.date, locale)}</p>
              <h2 className="mt-2 font-display text-4xl leading-none">{t(post.title, locale)}</h2>
              <p className="mt-3 text-sm">{t(post.description, locale)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function journalStops(slug: string, locale: Locale) {
  const sk = locale === "sk";
  if (slug === "leziak-alebo-ipa") {
    return [
      { href: "/piva#lager", label: sk ? "Ležiaky — Grunt a Citra" : "Lagers — Grunt and Citra" },
      { href: "/piva#hop", label: sk ? "Chmeľ a IPA — Patriot" : "Hops and IPA — Patriot" },
    ];
  }
  return [{ href: "/piva", label: t(ui.allBeers, locale) }];
}

export function PostView({ locale, slug }: { locale: Locale; slug: string }) {
  const post = getPost(slug);
  if (!post) notFound();
  const schema = articleSchema(locale, slug);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      {schema ? <JsonLd data={schema} /> : null}
      <p className="text-xs text-muted">{formatDate(post.date, locale)} · Pivovar General</p>
      <h1 className="mt-2 font-display text-4xl leading-none sm:text-6xl">{t(post.title, locale)}</h1>
      <p className="mt-4 text-lg">{t(post.description, locale)}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image} alt="" className="mt-8 w-full" />
      {post.sections.map((section) => (
        <section key={section.heading.sk} className="mt-8">
          <h2 className="font-display text-3xl">{t(section.heading, locale)}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.sk} className="mt-3">
              {t(paragraph, locale)}
            </p>
          ))}
        </section>
      ))}
      <NextStop locale={locale} links={journalStops(slug, locale)} />
    </article>
  );
}

export function LegalView({ locale }: { locale: Locale }) {
  const sk = locale === "sk";
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl leading-none sm:text-5xl">{sk ? "Ochrana údajov a cookies" : "Privacy and cookies"}</h1>
      <div className="mt-6 space-y-4">
        <p>
          {sk
            ? "Tento web nepoužíva analytické ani marketingové cookies. Potvrdenie, že máte 18 rokov, sa ukladá len v tomto prehliadači a po zatvorení karty zmizne."
            : "This website does not use analytics or marketing cookies. The confirmation that you are 18 is stored only in this browser and disappears when the tab closes."}
        </p>
        <p>
          {sk
            ? `Správca osobných údajov podľa súčasného webu pivovaru je ${place.company}, IČO ${place.ico}, ${place.billingStreet}, ${place.billingPostalCode} ${place.billingCity}. IČ DPH ${place.vat}.`
            : `According to the brewery’s current website, the data controller is ${place.company}, company ID ${place.ico}, ${place.billingStreet}, ${place.billingPostalCode} ${place.billingCity}. VAT ID ${place.vat}.`}
        </p>
        <p>
          {sk
            ? "Anglické znenie je pracovný preklad na schválenie. Právne záväzné ostáva slovenské znenie na pôvodnom webe, kým pivovar neschváli nový text."
            : "The English text is a working translation for review. Until the brewery approves a new text, the binding version is the Slovak one on the current website."}
        </p>
        <p>
          <a className="underline" href="https://pivovargeneral.sk/ochrana-sukromia/">
            pivovargeneral.sk/ochrana-sukromia
          </a>
          <br />
          <a className="underline" href="https://pivovargeneral.sk/zasady-pouzivania-suborov-cookie-eu/">
            pivovargeneral.sk/zasady-pouzivania-suborov-cookie-eu
          </a>
        </p>
      </div>
    </article>
  );
}
