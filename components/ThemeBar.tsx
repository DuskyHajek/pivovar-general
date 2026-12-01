"use client";

import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { t } from "@/lib/site";

const themes = ["violet", "original", "green", "night"] as const;
type Theme = (typeof themes)[number];

function isTheme(value: string | undefined): value is Theme {
  return value === "violet" || value === "original" || value === "green" || value === "night";
}

export function ThemeBar({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<Theme>("violet");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("pg-theme");
    } catch {
      saved = null;
    }
    const next: Theme = isTheme(saved ?? undefined) ? (saved as Theme) : "violet";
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
    <div className="flex flex-col items-center border-b border-rule bg-header px-3 py-1 text-xs text-on-header sm:flex-row sm:justify-center sm:gap-1">
      <span className="px-1 pt-1 text-center opacity-70 sm:py-0">{t(ui.look, locale)}</span>
      <span className="flex flex-wrap justify-center">
        {themes.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => choose(id)}
            className={theme === id ? "min-h-11 px-3 text-mark underline decoration-2 underline-offset-4" : "min-h-11 px-3 opacity-70 hover:opacity-100"}
            aria-pressed={theme === id}
          >
            {t(ui.themes[id], locale)}
          </button>
        ))}
      </span>
    </div>
  );
}
