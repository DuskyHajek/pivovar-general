"use client";

import { useEffect, useRef, useState } from "react";
import { beers, pexesoSlugs } from "@/content/beers";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { t } from "@/lib/site";

type Card = { id: string; slug: string; name: string; image: string };

function shuffle<T>(list: T[]) {
  const next = [...list];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

function deal(): Card[] {
  const pairs = pexesoSlugs.flatMap((slug) => {
    const beer = beers.find((item) => item.slug === slug);
    if (!beer) return [];
    return [0, 1].map((copy) => ({
      id: `${slug}-${copy}`,
      slug,
      name: beer.name,
      image: beer.image,
    }));
  });
  return shuffle(pairs);
}

export function PexesoGame({ locale }: { locale: Locale }) {
  const [cards, setCards] = useState<Card[]>(() => deal());
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [reduced, setReduced] = useState(false);
  const openRef = useRef<string[]>([]);
  const matchedRef = useRef<string[]>([]);
  const lockRef = useRef(false);
  const timer = useRef<number | null>(null);
  const sk = locale === "sk";

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => {
      media.removeEventListener("change", apply);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function again() {
    if (timer.current) window.clearTimeout(timer.current);
    lockRef.current = false;
    openRef.current = [];
    matchedRef.current = [];
    setCards(deal());
    setOpen([]);
    setMatched([]);
    setMoves(0);
  }

  function flip(id: string) {
    if (lockRef.current || matchedRef.current.includes(id) || openRef.current.includes(id) || openRef.current.length >= 2) return;
    const next = [...openRef.current, id];
    openRef.current = next;
    setOpen(next);
    if (next.length < 2) return;
    setMoves((count) => count + 1);
    const [first, second] = next.map((cardId) => cards.find((card) => card.id === cardId));
    if (first && second && first.slug === second.slug) {
      const found = [...matchedRef.current, first.id, second.id];
      matchedRef.current = found;
      openRef.current = [];
      setMatched(found);
      setOpen([]);
      return;
    }
    lockRef.current = true;
    timer.current = window.setTimeout(() => {
      openRef.current = [];
      setOpen([]);
      lockRef.current = false;
    }, reduced ? 0 : 650);
  }

  const won = matched.length === cards.length && cards.length > 0;

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-brand">Bratislava</p>
      <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">{t(ui.pexeso, locale)}</h1>
      <p className="mt-4">{t(ui.pexesoLead, locale)}</p>
      <p className="mt-4 text-sm text-muted">
        {t(ui.pexesoMoves, locale)}: {moves}
        {won ? ` · ${t(ui.pexesoDone, locale)}` : ""}
      </p>
      <div className="mt-6 grid grid-cols-4 gap-2">
        {cards.map((card) => {
          const faceUp = open.includes(card.id) || matched.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className="pop flex aspect-square items-center justify-center border border-line bg-header p-1 disabled:opacity-100"
              aria-label={faceUp ? card.name : t(ui.pexesoHidden, locale)}
              disabled={matched.includes(card.id)}
              onClick={() => flip(card.id)}
            >
              {faceUp ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={card.image} alt="" className="h-full w-full bg-[#efe4d2] object-contain" />
              ) : (
                <span aria-hidden="true" className="font-display text-2xl text-on-header">
                  G
                </span>
              )}
            </button>
          );
        })}
      </div>
      <button type="button" className="mt-6 inline-flex min-h-11 items-center bg-signal px-4 text-sm font-medium text-on-signal" onClick={again}>
        {t(ui.pexesoAgain, locale)}
      </button>
      {won ? (
        <p className="mt-4 text-sm">
          {sk ? "Osem pív z Bratislavy." : "Eight beers from Bratislava."}{" "}
          <a className="text-brand underline" href={locale === "sk" ? "/piva" : "/en/piva"}>
            {t(ui.allBeers, locale)}
          </a>
        </p>
      ) : null}
    </div>
  );
}
