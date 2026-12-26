"use client";

import { states } from "@/data/states";

type Props = { counts: Record<string, number>; city: string; onPick: (city: string) => void };

// Lagos and Ogun sit close together, so their labels are pulled apart
const label: Record<string, [number, number]> = { Lagos: [70, 512], Ogun: [58, 392], Benin: [205, 455], Abuja: [292, 312] };

export function NigeriaMap({ counts, city, onPick }: Props) {
  return (
    <div>
      <svg viewBox="-24 170 520 440" className="block w-full" role="group" aria-label="Choose a city on the map">
        <image href="/nigeria.svg" x="0" y="0" width="744" height="600" />
        {states.map((state) => {
          const [x, y] = label[state.city];
          const count = counts[state.city] ?? 0;
          const on = city === state.city;
          return (
            <g
              key={state.city}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${state.city}, ${count} ${count === 1 ? "listing" : "listings"}`}
              onClick={() => onPick(on ? "" : state.city)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                onPick(on ? "" : state.city);
              }}
              className="map-state"
            >
              <path d={state.d} />
              <line x1={state.x} y1={state.y} x2={x} y2={y} />
              <circle cx={x} cy={y} r="21" />
              <text x={x} y={y + 6} textAnchor="middle" className="map-count">{count}</text>
              <text x={x + 29} y={y + 6}>{state.city}</text>
            </g>
          );
        })}
      </svg>
      <p className="mt-3 text-[15px] text-(--soft)">The map shows the state only. The exact place is shared when you book an inspection.</p>
      <p className="mt-1 text-xs text-(--soft)">Map: <a href="https://mapsvg.com/maps/nigeria" target="_blank" rel="noopener noreferrer" className="underline">MapSVG</a>, CC BY 4.0</p>
    </div>
  );
}
