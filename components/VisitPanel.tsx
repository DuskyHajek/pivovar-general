import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { place, t } from "@/lib/site";

export function VisitPanel({ locale, layout }: { locale: Locale; layout: "feature" | "line" }) {
  const sk = locale === "sk";
  const photo = "/media/brewery.webp";
  const alt = sk ? "Pivovar General v Bratislave" : "Pivovar General in Bratislava";

  if (layout === "line") {
    return (
      <p className="mt-4 border border-line bg-foam px-4 py-3 text-sm">
        {t(ui.pickup, locale)} {t(place.hours, locale)}
        {" · "}
        <a className="text-brand underline" href={place.map}>
          {t(ui.map, locale)}
        </a>
      </p>
    );
  }

  const copy = (
    <>
      <p className="text-xs uppercase tracking-[0.18em] text-brand">{sk ? "Predajňa" : "The shop"}</p>
      <h2 className="mt-3 font-display text-3xl">{sk ? "Príďte na Magnetovú." : "Come to Magnetová."}</h2>
      <p className="mt-3 text-sm">
        {place.street}, {place.postalCode} {place.city}
        <br />
        {t(place.hours, locale)}
      </p>
      <span className="mt-5 inline-flex min-h-11 items-center text-sm text-brand">{t(ui.map, locale)}</span>
    </>
  );

  return (
    <section className="mt-8 grid items-stretch gap-4 md:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt={alt} className="pop lift h-64 w-full object-cover md:h-full" />
      <a href={place.map} className="lift flex flex-col border border-line bg-foam p-6">
        {copy}
      </a>
    </section>
  );
}
