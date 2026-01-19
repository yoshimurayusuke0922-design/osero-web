import { Board, Cell, Player } from './types';

export const BOARD_SIZE = 8;

export function createInitialBoard(): Board {
  const board: Board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(0));
  board[3][3] = 1;
  board[3][4] = 2;
  board[4][3] = 2;
  board[4][4] = 1;
  return board;
}

export function scanDirection(
  board: Board,
  x: number,
  y: number,
  dx: number,
  dy: number,
  me: Player,
  opponent: Player
): { x: number; y: number }[] {
  const flips: { x: number; y: number }[] = [];
  let cx = x + dx;
  let cy = y + dy;
  while (cx >= 0 && cx < BOARD_SIZE && cy >= 0 && cy < BOARD_SIZE) {
    const cell = board[cy][cx];
    if (cell === opponent) {
      flips.push({ x: cx, y: cy });
    } else if (cell === me) {
      return flips; // found own stone, valid
    } else {
      break; // empty or out
    }
    cx += dx;
    cy += dy;
  }
  return []; // no own stone found
}

export function isLegalMove(board: Board, x: number, y: number, player: Player): boolean {
  if (board[y][x] !== 0) return false;
  const opponent: Player = player === 1 ? 2 : 1;
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
  ];
  for (const [dx, dy] of directions) {
    if (scanDirection(board, x, y, dx, dy, player, opponent).length > 0) {
      return true;
    }
  }
  return false;
}

export function getLegalMoves(board: Board, player: Player): { x: number; y: number }[] {
  const moves: { x: number; y: number }[] = [];
  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      if (isLegalMove(board, x, y, player)) {
        moves.push({ x, y });
      }
    }
  }
  return moves;
}

export function makeMove(board: Board, x: number, y: number, player: Player): Board {
  const newBoard = board.map(row => [...row]);
  newBoard[y][x] = player;
  const opponent: Player = player === 1 ? 2 : 1;
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
  ];
  for (const [dx, dy] of directions) {
    const flips = scanDirection(board, x, y, dx, dy, player, opponent);
    for (const flip of flips) {
      newBoard[flip.y][flip.x] = player;
    }
  }
  return newBoard;
}

export function countStones(board: Board): { black: number; white: number } {
  let black = 0;
  let white = 0;
  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      if (board[y][x] === 1) black++;
      else if (board[y][x] === 2) white++;
    }
  }
  return { black, white };
}

export function isGameOver(board: Board, turn: Player): boolean {
  const legalMoves = getLegalMoves(board, turn);
  if (legalMoves.length > 0) return false;
  const opponent: Player = turn === 1 ? 2 : 1;
  const opponentMoves = getLegalMoves(board, opponent);
  return opponentMoves.length === 0;
}

export function getWinner(board: Board): Player | 'draw' | null {
  const { black, white } = countStones(board);
  if (black > white) return 1;
  if (white > black) return 2;
  if (black === white) return 'draw';
  return null; // game not over
}