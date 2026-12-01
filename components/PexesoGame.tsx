"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Plane } from "@/components/BrandMark";
import { beers, pexesoSlugs } from "@/content/beers";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { betterRound, formatClock, type PexesoBest } from "@/lib/pexeso";
import { t } from "@/lib/site";

type Card = { id: string; slug: string; name: string; image: string };

const bestKey = "pg-pexeso";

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

function readBest(): PexesoBest | null {
  try {
    const raw = localStorage.getItem(bestKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PexesoBest>;
    if (typeof parsed.seconds !== "number" || typeof parsed.moves !== "number") return null;
    if (parsed.seconds < 0 || parsed.moves < 1) return null;
    return { seconds: parsed.seconds, moves: parsed.moves };
  } catch {
    return null;
  }
}

function writeBest(best: PexesoBest) {
  try {
    localStorage.setItem(bestKey, JSON.stringify(best));
  } catch {
    /* private mode */
  }
}

export function PexesoGame({ locale }: { locale: Locale }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [miss, setMiss] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [pairName, setPairName] = useState("");
  const [best, setBest] = useState<PexesoBest | null>(null);
  const [reduced, setReduced] = useState(false);
  const openRef = useRef<string[]>([]);
  const matchedRef = useRef<string[]>([]);
  const movesRef = useRef(0);
  const lockRef = useRef(false);
  const startedAt = useRef<number | null>(null);
  const timer = useRef<number | null>(null);
  const sk = locale === "sk";

  useLayoutEffect(() => {
    setCards(deal());
  }, []);

  useEffect(() => {
    setBest(readBest());
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => {
      media.removeEventListener("change", apply);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (startedAt.current == null) return;
      setElapsed(Math.floor((Date.now() - startedAt.current) / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const won = matched.length === cards.length && cards.length > 0;

  function again() {
    if (timer.current) window.clearTimeout(timer.current);
    lockRef.current = false;
    startedAt.current = null;
    openRef.current = [];
    matchedRef.current = [];
    movesRef.current = 0;
    setCards(deal());
    setOpen([]);
    setMatched([]);
    setMiss([]);
    setMoves(0);
    setElapsed(0);
    setRunning(false);
    setPairName("");
  }

  function flip(id: string) {
    if (lockRef.current || matchedRef.current.includes(id) || openRef.current.includes(id) || openRef.current.length >= 2) return;
    const next = [...openRef.current, id];
    openRef.current = next;
    setOpen(next);
    if (startedAt.current == null) {
      startedAt.current = Date.now();
      setRunning(true);
    }
    if (next.length < 2) {
      setPairName("");
      return;
    }
    movesRef.current += 1;
    const nextMoves = movesRef.current;
    setMoves(nextMoves);
    const [first, second] = next.map((cardId) => cards.find((card) => card.id === cardId));
    if (first && second && first.slug === second.slug) {
      const found = [...matchedRef.current, first.id, second.id];
      matchedRef.current = found;
      openRef.current = [];
      setMatched(found);
      setOpen([]);
      setMiss([]);
      setPairName(first.name);
      if (found.length === cards.length) {
        const seconds = Math.floor((Date.now() - (startedAt.current ?? Date.now())) / 1000);
        setElapsed(seconds);
        setRunning(false);
        const round = { seconds, moves: nextMoves };
        setBest((prev) => {
          if (!betterRound(round, prev)) return prev;
          writeBest(round);
          return round;
        });
      }
      return;
    }
    lockRef.current = true;
    if (!reduced) setMiss(next);
    timer.current = window.setTimeout(() => {
      openRef.current = [];
      setOpen([]);
      setMiss([]);
      lockRef.current = false;
    }, reduced ? 0 : 650);
  }

  const pairs = pexesoSlugs.length;

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.2em] text-brand">Bratislava</p>
      <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">{t(ui.pexeso, locale)}</h1>
      <p className="mt-4">{t(ui.pexesoLead, locale)}</p>
      <p className="mt-4 text-sm text-muted">
        {t(ui.pexesoMoves, locale)}: {moves}
        {" · "}
        {t(ui.pexesoTime, locale)}: {formatClock(elapsed)}
        {" · "}
        {t(ui.pexesoPairs, locale)}: {matched.length / 2}/{pairs}
        {won ? ` · ${t(ui.pexesoDone, locale)}` : ""}
      </p>
      <p className="mt-2 min-h-5 text-sm" aria-live="polite">
        {pairName ? `${t(ui.pexesoMatch, locale)}: ${pairName}` : ""}
      </p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {cards.map((card) => {
          const faceUp = open.includes(card.id) || matched.includes(card.id);
          const showMiss = !reduced && miss.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className={
                showMiss
                  ? "card-flip relative aspect-square border border-signal bg-header p-0 disabled:opacity-100"
                  : "card-flip relative aspect-square border border-line bg-header p-0 disabled:opacity-100"
              }
              aria-label={faceUp ? card.name : t(ui.pexesoHidden, locale)}
              disabled={matched.includes(card.id)}
              onClick={() => flip(card.id)}
            >
              <span className="card-flip-inner relative block h-full w-full" data-up={faceUp ? "true" : "false"}>
                <span className="card-face absolute inset-0 flex items-center justify-center">
                  <Plane className="h-8 w-12 text-on-header sm:h-9 sm:w-14" />
                </span>
                <span className="card-face card-face-front absolute inset-0 flex items-center justify-center bg-[#efe4d2] p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt="" className="h-full w-full object-contain" />
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <button type="button" className="mt-6 inline-flex min-h-11 items-center bg-signal px-4 text-sm font-medium text-on-signal" onClick={again}>
        {t(ui.pexesoAgain, locale)}
      </button>
      {won && best ? (
        <p className="mt-4 text-sm text-muted">
          {t(ui.pexesoBest, locale)}: {formatClock(best.seconds)} · {t(ui.pexesoMoves, locale)}: {best.moves}
        </p>
      ) : null}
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
