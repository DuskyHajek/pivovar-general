export type PexesoBest = { seconds: number; moves: number };

export function formatClock(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

export function betterRound(next: PexesoBest, prev: PexesoBest | null) {
  if (!prev) return true;
  if (next.moves !== prev.moves) return next.moves < prev.moves;
  return next.seconds < prev.seconds;
}
