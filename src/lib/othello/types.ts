export type Player = 1 | 2; // 1: black, 2: white
export type Cell = 0 | 1 | 2; // 0: empty, 1: black, 2: white
export type Board = Cell[][];
export type Mode = "solo" | "local2";

export interface GameState {
  board: Board;
  turn: Player;
  mode: Mode;
  humanColor?: Player; // for solo mode
}