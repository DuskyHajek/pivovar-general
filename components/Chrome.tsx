"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { ThemeBar } from "@/components/ThemeBar";
import { nav, ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { locPath, otherLocale, place, shop, social, t } from "@/lib/site";

function Logo() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-light.png" alt="Pivovar General" className="logo-light h-10 w-auto sm:h-16" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/logo-dark.png" alt="Pivovar General" className="logo-dark h-10 w-auto sm:h-16" />
    </>
  );
}

function isCurrent(href: string, path: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

function MenuLinks({ locale, path, onNavigate, className }: { locale: Locale; path: string; onNavigate?: () => void; className: string }) {
  return (
    <>
      {nav.map((item) => {
        const current = isCurrent(item.href, path);
        return (
          <Link
            key={item.href}
            href={locPath(locale, item.href)}
            aria-current={current ? "page" : undefined}
            onClick={() => {
              if (current) onNavigate?.();
            }}
            className={current ? `${className} text-mark underline decoration-2 underline-offset-4` : `${className} hover:text-mark`}
          >
            {t(item.label, locale)}
          </Link>
        );
      })}
    </>
  );
}

export function Header({ locale, path }: { locale: Locale; path: string }) {
  const other = otherLocale(locale);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const label = locale === "sk" ? "Hlavné menu" : "Main menu";

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="border-b border-rule bg-header text-on-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:py-3">
        <Link href={locPath(locale, "/")} className="flex min-w-0 items-center">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-3 text-sm lg:flex xl:gap-5" aria-label={label}>
          <MenuLinks locale={locale} path={path} className="inline-flex min-h-11 items-center" />
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 text-sm sm:gap-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-1.5 border border-current/30 px-2.5 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-0.5 w-4 bg-current" />
              <span className="block h-0.5 w-4 bg-current" />
              <span className="block h-0.5 w-4 bg-current" />
            </span>
            {open ? t(ui.close, locale) : t(ui.menu, locale)}
          </button>
          <Link href={locPath(other, path)} hrefLang={other} className="inline-flex min-h-11 items-center border border-current/30 px-2 hover:border-mark hover:text-mark">
            {t(ui.language, locale)}
          </Link>
          <a href={shop.home} className="lift inline-flex min-h-11 items-center bg-signal px-2.5 font-medium text-on-signal sm:px-3">
            {t(ui.shop, locale)}
          </a>
        </div>
      </div>
      <nav id={menuId} aria-label={label} className={`border-t border-rule lg:hidden ${open ? "block" : "hidden"}`}>
        <div className="mx-auto flex max-w-6xl flex-col px-2 py-1">
          <MenuLinks
            locale={locale}
            path={path}
            onNavigate={() => setOpen(false)}
            className="flex min-h-11 items-center px-2"
          />
        </div>
      </nav>
    </header>
  );
}

export function Footer({ locale, path }: { locale: Locale; path: string }) {
  const label = locale === "sk" ? "Hlavné menu" : "Main menu";

  return (
    <footer className="mt-16 bg-header text-on-header">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm opacity-80">
            {locale === "sk" ? "Remeselný pivovar z Bratislavy. Pivo, ktoré letí." : "A craft brewery from Bratislava. Beer that flies."}
          </p>
        </div>
        <nav aria-label={label}>
          <p className="opacity-60">{t(ui.mainMenu, locale)}</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3">
            {nav.map((item) => {
              const current = isCurrent(item.href, path);
              return (
                <li key={item.href}>
                  <Link
                    href={locPath(locale, item.href)}
                    aria-current={current ? "page" : undefined}
                    className={
                      current
                        ? "inline-flex min-h-11 items-center text-mark underline decoration-2 underline-offset-4"
                        : "inline-flex min-h-11 items-center hover:text-mark"
                    }
                  >
                    {t(item.label, locale)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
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
          <a className="inline-flex min-h-11 items-center hover:text-mark" href={`tel:${place.phone}`}>
            {place.phoneDisplay}
          </a>
          <a className="flex min-h-11 items-center hover:text-mark" href={`mailto:${place.salesEmail}`}>
            {place.salesEmail}
          </a>
          <a className="inline-flex min-h-11 items-center text-mark" href={social.instagram}>
            {social.handle}
          </a>
          <a className="flex min-h-11 items-center text-mark" href={place.map}>
            {t(ui.map, locale)}
          </a>
          <p className="mt-4 opacity-70">{t(ui.drink, locale)}</p>
          <Link className="mt-3 inline-flex min-h-11 items-center underline" href={locPath(locale, "/ochrana-sukromia")}>
            {locale === "sk" ? "Ochrana údajov a cookies" : "Privacy and cookies"}
          </Link>
        </div>
      </div>
      <ThemeBar locale={locale} />
    </footer>
  );
}
