"use client";

import React, { useState } from "react";
import { PageShell } from "@/components/PageShell";

const INITIAL_GRID = [
  ["5", "3", "", "", "7", "", "", "", ""],
  ["6", "", "", "1", "9", "5", "", "", ""],
  ["", "9", "8", "", "", "", "", "6", ""],
  ["8", "", "", "", "6", "", "", "", "3"],
  ["4", "", "", "8", "", "3", "", "", "1"],
  ["7", "", "", "", "2", "", "", "", "6"],
  ["", "6", "", "", "", "", "2", "8", ""],
  ["", "", "", "4", "1", "9", "", "", "5"],
  ["", "", "", "", "8", "", "", "7", "9"],
];

export default function CrosswordsPage() {
  const [board, setBoard] = useState<string[][]>(
    INITIAL_GRID.map((row) => [...row])
  );

  const handleChange = (r: number, c: number, val: string) => {
    if (INITIAL_GRID[r][c] !== "") return;
    const clean = val.replace(/[^1-9]/g, "").slice(-1);
    setBoard((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? clean : cell)) : row
      )
    );
  };

  return (
    <PageShell>
      <section className="kp-container pt-[24px] pb-[32px]">
        <h1 className="title--line__red">CROSSWORDS &amp; SUDOKU</h1>
        <p className="kp-excerpt mb-6">
          Daily Sudoku challenge — Thursday, December 17, 2026
        </p>

        <div className="max-w-[420px]">
          <div className="grid grid-cols-9 border-2 border-black bg-white">
            {board.map((row, r) =>
              row.map((cell, c) => {
                const fixed = INITIAL_GRID[r][c] !== "";
                return (
                  <input
                    key={`${r}-${c}`}
                    type="text"
                    inputMode="numeric"
                    value={cell}
                    readOnly={fixed}
                    onChange={(e) => handleChange(r, c, e.target.value)}
                    aria-label={`Row ${r + 1} Column ${c + 1}`}
                    className={`w-full aspect-square text-center font-sans text-[16px] focus:outline-none focus:bg-amber-50 border border-[#d4d4d4] ${
                      (c + 1) % 3 === 0 && c < 8 ? "border-r-2 border-r-black" : ""
                    } ${
                      (r + 1) % 3 === 0 && r < 8 ? "border-b-2 border-b-black" : ""
                    } ${
                      fixed ? "bg-[#f3f3f3] font-bold text-black" : "text-[#326CAC] font-semibold"
                    }`}
                  />
                );
              })
            )}
          </div>
          <button
            type="button"
            onClick={() => setBoard(INITIAL_GRID.map((row) => [...row]))}
            className="mt-4 bg-[#141414] hover:bg-[#D42620] text-white px-5 py-2 text-[13px] font-sans uppercase tracking-wider transition-colors"
          >
            Reset Grid
          </button>
        </div>
      </section>
    </PageShell>
  );
}
