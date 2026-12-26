"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

type State = "f" | "h" | "s";
type Block = { size: string; rows: State[][] };

const next: Record<State, State> = { f: "h", h: "s", s: "f" };
const names: Record<State, "free" | "held" | "sold"> = { f: "free", h: "held", s: "sold" };
const box = "min-h-11 w-full border border-line bg-coal px-3 text-base outline-none focus:border-white";

const resize = (block: Block, rows: number, plots: number): State[][] =>
  Array.from({ length: rows }, (_, row) => Array.from({ length: plots }, (_, plot) => block.rows[row]?.[plot] ?? "f"));
const between = (value: string, most: number) => Math.min(most, Math.max(1, Math.round(Number(value)) || 1));

// Draws the estate the way visitors will see it. Press a plot to change it from free, to on hold, to sold
export function PlotBuilder() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const change = (index: number, block: Partial<Block>) => setBlocks((all) => all.map((item, at) => (at === index ? { ...item, ...block } : item)));
  const add = () => setBlocks((all) => [...all, { size: "50ft x 100ft", rows: resize({ size: "", rows: [] }, 2, 8) }]);
  const starts = blocks.map((_, index) => blocks.slice(0, index).reduce((sum, block) => sum + block.rows.flat().length, 0));

  return (
    <fieldset className="border-t border-line pt-5">
      <legend className="float-left mb-1 w-full text-lg font-semibold">Plot layout</legend>
      {/* Read by the save step once the database exists */}
      <input type="hidden" name="layout" value={JSON.stringify(blocks.map((block) => ({ size: block.size, rows: block.rows.map((row) => row.join("")) })))} />
      <p className="clear-both text-[15px] text-mist">
        {blocks.length ? "Press a plot to change it: free, on hold, sold." : "Leave it empty if the survey is not done. Visitors will see “Plots coming soon”."}
      </p>
      <div className="mt-4 space-y-5">
        {blocks.map((block, index) => (
          <div key={index} className="border border-line p-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Block {index + 1}</p>
              <button type="button" onClick={() => setBlocks((all) => all.filter((_, at) => at !== index))} aria-label={`Remove block ${index + 1}`} className="flex size-11 items-center justify-center"><Trash2 aria-hidden className="size-5" /></button>
            </div>
            <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2">
              <label className="text-sm">Plot size<input value={block.size} onChange={(event) => change(index, { size: event.target.value })} className={box} /></label>
              <label className="text-sm">Rows<input type="number" min={1} max={6} value={block.rows.length} onChange={(event) => change(index, { rows: resize(block, between(event.target.value, 6), block.rows[0].length) })} className={box} /></label>
              <label className="text-sm">In a row<input type="number" min={1} max={14} value={block.rows[0].length} onChange={(event) => change(index, { rows: resize(block, block.rows.length, between(event.target.value, 14)) })} className={box} /></label>
            </div>
            <div className="mt-3 grid gap-[3px] bg-[#6c6a63] p-2">
              {block.rows.map((row, line) => (
                <div key={line} className="flex gap-[3px]">
                  {row.map((state, plot) => {
                    const number = starts[index] + line * row.length + plot + 1;
                    return (
                      <button
                        key={plot}
                        type="button"
                        data-state={names[state]}
                        aria-label={`Plot ${number}, ${names[state] === "held" ? "on hold" : names[state]}`}
                        onClick={() => change(index, { rows: block.rows.map((one, at) => (at === line ? one.map((old, spot) => (spot === plot ? next[old] : old)) : one)) })}
                        className="plot !h-11 !p-1 !text-xs"
                      >
                        {number}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={add} className="mt-4 flex min-h-11 items-center gap-2 border border-line px-4 font-semibold hover:border-white"><Plus aria-hidden className="size-5" /> Add a block of plots</button>
    </fieldset>
  );
}
