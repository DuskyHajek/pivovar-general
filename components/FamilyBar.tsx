"use client";

import { useEffect, useRef, useState } from "react";
import { familyOrder } from "@/content/beers";
import { ui } from "@/content/ui";
import type { BeerFamily, Locale } from "@/content/types";
import { t } from "@/lib/site";

function isFamily(value: string): value is BeerFamily {
  return familyOrder.includes(value as BeerFamily);
}

export function FamilyBar({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<BeerFamily>("lager");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const apply = () => document.documentElement.style.setProperty("--family-bar-h", `${el.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--family-bar-h");
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (isFamily(hash)) setActive(hash);

    const sections = familyOrder.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id && isFamily(id)) setActive(id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={barRef} className="-mx-4 border-y border-line bg-paper px-4 py-2">
      <nav aria-label={t(ui.familiesNav, locale)} className="flex gap-2 overflow-x-auto overscroll-x-contain">
        {familyOrder.map((family) => {
          const current = active === family;
          return (
            <a
              key={family}
              href={`#${family}`}
              onClick={() => setActive(family)}
              aria-current={current ? "location" : undefined}
              className={
                current
                  ? "inline-flex min-h-11 shrink-0 items-center border border-ink bg-ink px-3 text-sm text-paper"
                  : "inline-flex min-h-11 shrink-0 items-center border border-line px-3 text-sm"
              }
            >
              {t(ui.families[family], locale)}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
