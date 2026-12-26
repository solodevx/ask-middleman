"use client";

import { useState } from "react";
import { newTab, whatsappMessage } from "@/config/brands";
import { estates, type PlotState } from "@/data/estates";

const states: Record<string, PlotState> = { f: "free", h: "held", s: "sold" };
const words: Record<PlotState, string> = { free: "Free", held: "On hold", sold: "Sold" };

export function EstatePlan() {
  const [which, setWhich] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const estate = estates[which];
  const ask = (text: string) => <a href={whatsappMessage(text)} {...newTab} className="button mt-6">Tell me when they open</a>;

  if (!estate) {
    return (
      <div className="plan-soon">
        <p className="font-display text-4xl">Plots coming soon</p>
        <p className="mt-3 text-lg">New estates will be added here with their full layout.</p>
        {ask("Hello, please tell me when new estate plots are open.")}
      </div>
    );
  }

  let number = 0;
  const blocks = estate.blocks.map((block) => ({
    size: block.size,
    rows: block.rows.map((row) => [...row].map((letter) => ({ number: ++number, state: states[letter], size: block.size }))),
  }));
  const plots = blocks.flatMap((block) => block.rows.flat());
  const plot = plots.find((item) => item.number === picked);
  const free = plots.filter((item) => item.state === "free").length;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-14">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an estate">
          {estates.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={index === which} onClick={() => { setWhich(index); setPicked(null); }} className="min-h-11 border border-white/40 px-5 font-semibold hover:border-white aria-pressed:bg-white aria-pressed:text-ink">
              {item.name}
            </button>
          ))}
        </div>
        {plots.length === 0 ? (
          <div className="plan-soon mt-6">
            <p className="font-display text-4xl">Plots coming soon</p>
            <p className="mt-3 text-lg">The layout for {estate.name} will be added here once the survey is done.</p>
            {ask(`Hello, please tell me when plots open at ${estate.name}, ${estate.city}.`)}
          </div>
        ) : (<>
        <div className="plan mt-6">
          {blocks.map((block, index) => (
            <div key={index} className="plan-block">
              {block.rows.map((row, line) => (
                <div key={line} className="flex gap-[3px]">
                  {row.map((item) => (
                    <button
                      key={item.number}
                      type="button"
                      disabled={item.state === "sold"}
                      aria-pressed={item.number === picked}
                      aria-label={`Plot ${item.number}, ${item.size}, ${words[item.state]}`}
                      onClick={() => setPicked(item.number)}
                      className="plot"
                      data-state={item.state}
                    >
                      {item.number}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {(Object.keys(words) as PlotState[]).map((state) => (
            <li key={state} className="flex items-center gap-2"><span aria-hidden className="plot-key" data-state={state} />{words[state]}</li>
          ))}
        </ul>
        </>)}
      </div>
      <div className="self-end">
        <h3 className="font-display text-4xl">{estate.name}</h3>
        <dl className="mt-5 divide-y divide-white/25 border-y border-white/25 [&>div]:flex [&>div]:justify-between [&>div]:gap-6 [&>div]:py-3 [&_dd]:text-right [&_dd]:font-semibold">
          <div><dt>Location</dt><dd>{estate.city}</dd></div>
          <div><dt>Total size</dt><dd>{estate.size}</dd></div>
          <div><dt>Work so far</dt><dd>{estate.stage}</dd></div>
          <div><dt>Price from</dt><dd>{estate.price}</dd></div>
          <div><dt>Plots free</dt><dd>{plots.length ? `${free} of ${plots.length}` : "Coming soon"}</dd></div>
        </dl>
        <p aria-live="polite" className="mt-5 min-h-14 text-lg">
          {plot ? `Plot ${plot.number}, ${plot.size}. ${plot.state === "held" ? "Someone is holding it. Ask if it opens up." : "This one is free."}` : plots.length ? "Choose a plot on the layout to ask about it." : "You can still ask about the estate."}
        </p>
        <a href={whatsappMessage(`Hello, I'm interested in ${plot ? `plot ${plot.number} (${plot.size}) at` : "a plot at"} ${estate.name}, ${estate.city}.`)} {...newTab} className="button mt-3">
          {plot ? `Ask about plot ${plot.number}` : "Ask about this estate"}
        </a>
        <p className="mt-4 text-sm text-white/75">Sample estates and layouts, to show how it will work.</p>
      </div>
    </div>
  );
}
