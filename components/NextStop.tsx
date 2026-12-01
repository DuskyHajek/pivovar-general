import Link from "next/link";
import { Plane } from "@/components/BrandMark";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { locPath, t } from "@/lib/site";

export function NextStop({
  locale,
  links,
}: {
  locale: Locale;
  links: { href: string; label: string; external?: boolean }[];
}) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={t(ui.nextStop, locale)} className="mt-10 border-t border-line pt-6">
      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-brand">
        <Plane className="h-4 w-6 shrink-0" />
        {t(ui.nextStop, locale)}
      </p>
      <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {links.map((link) => (
          <li key={link.href + link.label}>
            {link.external ? (
              <a href={link.href} className="inline-flex min-h-11 items-center border border-line px-4 text-sm hover:border-brand">
                {link.label}
              </a>
            ) : (
              <Link href={locPath(locale, link.href)} className="inline-flex min-h-11 items-center border border-line px-4 text-sm hover:border-brand">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
