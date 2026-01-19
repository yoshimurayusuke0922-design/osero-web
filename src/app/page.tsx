"use client";

import React, { useEffect, useMemo, useState } from "react";
import { OthelloBoard } from "@/components/OthelloBoard";

import {
  createInitialBoard,
  getLegalMoves,
  makeMove,
  countStones,
  isGameOver,
  getWinner,
} from "@/lib/othello/rules";

import { chooseRandomMove } from "@/lib/othello/cpu";
import type { Board, Player } from "@/lib/othello/types";

type Mode = "solo" | "local2";

function other(p: Player): Player {
  return p === 1 ? 2 : 1;
}
function label(p: Player) {
  return p === 1 ? "黒" : "白";
}

export default function Page() {
  const [mode, setMode] = useState<Mode>("local2");
  const [humanColor, setHumanColor] = useState<Player>(1);

  const [board, setBoard] = useState<Board>(() => createInitialBoard());
  const [turn, setTurn] = useState<Player>(1);
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const restart = () => {
    setBoard(createInitialBoard());
    setTurn(1);
    setMessage("");
    setGameOver(false);
  };

  const legalMoves = useMemo(() => getLegalMoves(board, turn), [board, turn]);
  const counts = useMemo(() => countStones(board), [board]);

  const isCpuTurn = useMemo(
    () => mode === "solo" && turn !== humanColor,
    [mode, turn, humanColor]
  );

  const advanceTurn = (nextBoard: Board, nextTurn: Player, passMessage?: string) => {
    if (isGameOver(nextBoard, nextTurn)) {
      setBoard(nextBoard);
      setTurn(nextTurn);
      setGameOver(true);

      const w = getWinner(nextBoard);
      if (w === 1) setMessage("ゲーム終了：黒の勝ち");
      else if (w === 2) setMessage("ゲーム終了：白の勝ち");
      else setMessage("ゲーム終了：引き分け");
      return;
    }

    const nextMoves = getLegalMoves(nextBoard, nextTurn);
    if (nextMoves.length === 0) {
      const passed = nextTurn;
      const afterPass = other(nextTurn);

      if (isGameOver(nextBoard, afterPass)) {
        setBoard(nextBoard);
        setTurn(afterPass);
        setGameOver(true);

        const w = getWinner(nextBoard);
        if (w === 1) setMessage("ゲーム終了：黒の勝ち");
        else if (w === 2) setMessage("ゲーム終了：白の勝ち");
        else setMessage("ゲーム終了：引き分け");
        return;
      }

      setBoard(nextBoard);
      setTurn(afterPass);
      setMessage(`${label(passed)}はパス`);
      return;
    }

    setBoard(nextBoard);
    setTurn(nextTurn);
    setMessage(passMessage ?? "");
  };

  const onClickCell = (x: number, y: number) => {
    if (gameOver) return;
    if (isCpuTurn) return;

    const isLegal = legalMoves.some((m) => m.x === x && m.y === y);
    if (!isLegal) return;

    const nextBoard = makeMove(board, x, y, turn);
    advanceTurn(nextBoard, other(turn));
  };

  useEffect(() => {
    if (gameOver) return;
    if (!isCpuTurn) return;

    const t = setTimeout(() => {
      const moves = getLegalMoves(board, turn);
      if (moves.length === 0) {
        advanceTurn(board, other(turn));
        return;
      }
      const picked = chooseRandomMove(moves);
      if (!picked) return;

      const nextBoard = makeMove(board, picked.x, picked.y, turn);
      advanceTurn(nextBoard, other(turn));
    }, 300);

    return () => clearTimeout(t);
  }, [gameOver, isCpuTurn, board, turn]);

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-4xl space-y-4">
        <h1 className="text-xl sm:text-2xl font-bold">オセロ（MVP）</h1>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 rounded-xl border p-4">
          <div className="space-y-1">
            <div className="font-medium">
              {gameOver ? "ゲーム終了" : `手番: ${label(turn)}`}
            </div>
            <div className="text-sm text-slate-600">
              黒: {counts.black} / 白: {counts.white}
            </div>
            {message && <div className="text-sm text-slate-700">{message}</div>}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm">
              モード:
              <select
                className="ml-2 rounded border px-2 py-1"
                value={mode}
                onChange={(e) => setMode(e.target.value as Mode)}
              >
                <option value="solo">1人（CPU）</option>
                <option value="local2">2人（ローカル）</option>
              </select>
            </label>

            <label className="text-sm">
              人間の色:
              <select
                className="ml-2 rounded border px-2 py-1"
                value={humanColor}
                onChange={(e) => setHumanColor(Number(e.target.value) as Player)}
                disabled={mode !== "solo"}
              >
                <option value={1}>黒（先手）</option>
                <option value={2}>白（後手）</option>
              </select>
            </label>

            <button
              className="rounded bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
              onClick={restart}
            >
              リスタート
            </button>
          </div>
        </div>

        <OthelloBoard
          board={board}
          legalMoves={legalMoves}
          onClickCell={onClickCell}
          disabled={gameOver || isCpuTurn}
        />
      </div>
    </main>
  );
}
