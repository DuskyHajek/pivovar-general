"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AgeNotice } from "@/components/AgeNotice";
import { Footer, Header } from "@/components/Chrome";
import { ThemeBar } from "@/components/ThemeBar";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { t } from "@/lib/site";

export function SiteFrame({
  locale,
  path,
  children,
}: {
  locale: Locale;
  path: string;
  children: React.ReactNode;
}) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const apply = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--header-h");
    };
  }, []);

  return (
    <>
      <Link
        href="#obsah"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        {t(ui.skip, locale)}
      </Link>
      <div ref={headerRef} className="sticky top-0 z-40">
        <ThemeBar locale={locale} />
        <Header locale={locale} path={path} />
      </div>
      <main id="obsah" lang={locale} className="flex-1">
        {children}
      </main>
      <Footer locale={locale} path={path} />
      <AgeNotice locale={locale} />
    </>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
