import { describe, it, expect } from 'vitest';
import { chooseRandomMove } from '../cpu';

describe('CPU', () => {
  it('chooses a move from legal moves', () => {
    const legalMoves = [
      { x: 0, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 2 }
    ];
    const move = chooseRandomMove(legalMoves, () => 0.5); // middle
    expect(move).toEqual({ x: 1, y: 1 });
  });

  it('returns null if no legal moves', () => {
    const move = chooseRandomMove([]);
    expect(move).toBeNull();
  });
});