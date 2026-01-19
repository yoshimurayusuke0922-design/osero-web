"use client";

import React from "react";

type Cell = 0 | 1 | 2;

function stoneClass(v: Cell) {
  if (v === 1) return "bg-black";
  if (v === 2) return "bg-white";
  return "bg-transparent";
}

export function OthelloBoard(props: {
  board: Cell[][];
  legalMoves: Array<{ x: number; y: number }>;
  onClickCell: (x: number, y: number) => void;
  disabled?: boolean;
}) {
  const { board, legalMoves, onClickCell, disabled } = props;
  const legalSet = new Set(legalMoves.map((m) => `${m.x},${m.y}`));

  return (
    <div className="inline-block rounded-xl bg-green-700 p-2 sm:p-3 shadow">
      <div className="grid grid-cols-8 gap-1">
        {board.map((row, y) =>
          row.map((cell, x) => {
            const isLegal = legalSet.has(`${x},${y}`);
            return (
              <button
                key={`${x}-${y}`}
                type="button"
                className="relative h-12 w-12 sm:h-10 sm:w-10 rounded bg-green-600 hover:bg-green-500 disabled:opacity-70"
                onClick={() => onClickCell(x, y)}
                disabled={disabled}
                aria-label={`cell ${x},${y}`}
              >
                {/* stone */}
                <div
                  className={`mx-auto my-auto h-10 w-10 sm:h-8 sm:w-8 rounded-full border border-black/20 ${stoneClass(
                    cell as Cell
                  )}`}
                />
                {/* legal move dot */}
                {cell === 0 && isLegal && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-yellow-300/90 shadow" />
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
