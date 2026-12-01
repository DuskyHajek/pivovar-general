import Link from "next/link";
import { nav, ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { locPath, otherLocale, place, shop, social, t } from "@/lib/site";

function Logo() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-vio.png" alt="Pivovar General" className="logo-vio h-12 w-auto sm:h-16" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-light.png" alt="Pivovar General" className="logo-light h-12 w-auto sm:h-16" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-dark.png" alt="Pivovar General" className="logo-dark h-12 w-auto sm:h-16" />
    </>
  );
}

export function Header({ locale, path }: { locale: Locale; path: string }) {
  const other = otherLocale(locale);
  return (
    <header className="border-b border-rule bg-header text-on-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:py-3">
        <Link href={locPath(locale, "/")} className="flex items-center">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-5 text-sm lg:flex" aria-label={locale === "sk" ? "Hlavné menu" : "Main menu"}>
          {nav.map((item) => (
            <Link key={item.href} href={locPath(locale, item.href)} className={path === item.href ? "text-mark" : "hover:text-mark"}>
              {t(item.label, locale)}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 text-sm">
          <Link href={locPath(other, path)} hrefLang={other} className="border border-current/30 px-2 py-2 hover:border-mark hover:text-mark">
            {t(ui.language, locale)}
          </Link>
          <a href={shop.home} className="lift bg-signal px-3 py-2 font-medium text-on-signal">
            {t(ui.shop, locale)}
          </a>
        </div>
      </div>
      <nav className="flex flex-wrap gap-x-4 gap-y-2 border-t border-rule px-4 py-3 text-sm lg:hidden" aria-label={locale === "sk" ? "Hlavné menu" : "Main menu"}>
        {nav.map((item) => (
          <Link key={item.href} href={locPath(locale, item.href)} className="hover:text-mark">
            {t(item.label, locale)}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-16 bg-header text-on-header">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm opacity-80">
            {locale === "sk" ? "Remeselný pivovar z Bratislavy. Pivo, ktoré letí." : "A craft brewery from Bratislava. Beer that flies."}
          </p>
        </div>
        <div className="text-sm">
          <p className="opacity-60">{t(ui.address, locale)}</p>
          <p className="mt-1">
            {place.street}
            <br />
            {place.postalCode} {place.city}
          </p>
          <p className="mt-3 opacity-60">{t(ui.hours, locale)}</p>
          <p>{t(place.hours, locale)}</p>
        </div>
        <div className="text-sm">
          <a className="block hover:text-mark" href={`tel:${place.phone}`}>
            {place.phoneDisplay}
          </a>
          <a className="mt-1 block hover:text-mark" href={`mailto:${place.salesEmail}`}>
            {place.salesEmail}
          </a>
          <a className="mt-4 inline-block text-mark" href={social.instagram}>
            {social.handle}
          </a>
          <a className="mt-4 block text-mark" href={place.map}>
            {t(ui.map, locale)}
          </a>
          <p className="mt-6 opacity-70">{t(ui.drink, locale)}</p>
          <Link className="mt-3 inline-block underline" href={locPath(locale, "/ochrana-sukromia")}>
            {locale === "sk" ? "Ochrana údajov a cookies" : "Privacy and cookies"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
