"use client";

import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { t } from "@/lib/site";

const themes = ["original", "green", "night"] as const;
type Theme = (typeof themes)[number];

function isTheme(value: string | undefined): value is Theme {
  return value === "original" || value === "green" || value === "night";
}

export function ThemeBar({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<Theme>("green");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("pg-theme");
    } catch {
      saved = null;
    }
    const next: Theme = isTheme(saved ?? undefined) ? (saved as Theme) : "green";
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);

  function choose(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("pg-theme", next);
    } catch {
      /* private mode */
    }
    setTheme(next);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 bg-black px-3 py-2 text-xs text-white">
      <span className="uppercase tracking-[0.14em] text-white/60">{t(ui.look, locale)}</span>
      {themes.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => choose(id)}
          className={theme === id ? "min-h-9 bg-white px-2.5 text-black" : "min-h-9 px-2.5 text-white/80 hover:text-white"}
          aria-pressed={theme === id}
        >
          {t(ui.themes[id], locale)}
        </button>
      ))}
    </div>
  );
}
