import Link from "next/link";
import { beers, familyOrder } from "@/content/beers";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { locPath, t } from "@/lib/site";

export function KegRange({ locale }: { locale: Locale }) {
  const kegs = beers.filter((beer) => beer.formats.some((format) => format.kind === "keg"));

  return (
    <section className="mt-12">
      <h2 className="font-display text-4xl">{t(ui.kegList, locale)}</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {familyOrder.map((family) => {
          const group = kegs.filter((beer) => beer.family === family);
          if (group.length === 0) return null;
          return (
            <div key={family}>
              <h3 className="text-xs uppercase tracking-[0.16em] text-brand">{t(ui.families[family], locale)}</h3>
              <ul className="mt-2">
                {group.map((beer) => (
                  <li key={beer.slug}>
                    <Link
                      href={locPath(locale, `/piva/${beer.slug}`)}
                      className="flex min-h-11 items-center justify-between gap-3 border-b border-line text-sm hover:text-brand"
                    >
                      <span>{beer.name}</span>
                      <span className="shrink-0 text-muted">{beer.plato ?? (beer.abv ? t(beer.abv, locale) : "")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
