"use client";

import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { t } from "@/lib/site";

export function AgeNotice({ locale }: { locale: Locale }) {
  return (
    <div id="age-notice" role="dialog" aria-labelledby="age-title" className="fixed inset-x-0 bottom-0 z-50 border-t border-ink bg-foam pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p id="age-title" className="font-display text-2xl tracking-wide">
            18+ · {t(ui.ageTitle, locale)}
          </p>
          <p className="text-sm">{t(ui.ageBody, locale)}</p>
        </div>
        <button
          type="button"
          className="min-h-11 bg-ink px-4 py-2 text-sm text-paper sm:shrink-0"
          onClick={() => {
            window.sessionStorage.setItem("pg-age", "1");
            document.documentElement.dataset.age = "ok";
          }}
        >
          {t(ui.ageOk, locale)}
        </button>
      </div>
    </div>
  );
}
