import { Player } from './types';

export function chooseRandomMove(
  legalMoves: { x: number; y: number }[],
  rng: () => number = Math.random
): { x: number; y: number } | null {
  if (legalMoves.length === 0) return null;
  const index = Math.floor(rng() * legalMoves.length);
  return legalMoves[index];
}