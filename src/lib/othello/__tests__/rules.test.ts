import { describe, it, expect } from 'vitest';
import { createInitialBoard, getLegalMoves, makeMove, countStones, isGameOver, getWinner } from '../rules';

describe('Othello Rules', () => {
  it('initial board has correct setup', () => {
    const board = createInitialBoard();
    expect(board[3][3]).toBe(1);
    expect(board[3][4]).toBe(2);
    expect(board[4][3]).toBe(2);
    expect(board[4][4]).toBe(1);
    expect(board[0][0]).toBe(0);
  });

  it('black has 4 legal moves at start', () => {
    const board = createInitialBoard();
    const moves = getLegalMoves(board, 1);
    expect(moves).toHaveLength(4);
    // Check specific moves: (2,4), (3,5), (4,2), (5,3)
    const expectedMoves = [
      { x: 2, y: 4 },
      { x: 3, y: 5 },
      { x: 4, y: 2 },
      { x: 5, y: 3 }
    ];
    expect(moves).toEqual(expect.arrayContaining(expectedMoves));
  });

  it('makeMove flips stones correctly', () => {
    const board = createInitialBoard();
    const newBoard = makeMove(board, 2, 4, 1); // black plays at (2,4)
    expect(newBoard[4][4]).toBe(1); // flipped
    expect(newBoard[3][4]).toBe(1); // flipped
    expect(newBoard[2][4]).toBe(1); // placed
  });

  it('countStones works', () => {
    const board = createInitialBoard();
    const counts = countStones(board);
    expect(counts.black).toBe(2);
    expect(counts.white).toBe(2);
  });

  it('game not over at start', () => {
    const board = createInitialBoard();
    expect(isGameOver(board, 1)).toBe(false);
  });

  // Add more tests as needed
});