"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { kinds, whatsappMessage } from "@/config/enquiry";
import { site } from "@/config/site";

const select = "finder-select min-h-12 w-full cursor-pointer appearance-none bg-transparent pr-7 text-lg font-semibold text-white outline-none";

export function Finder() {
  const [kind, setKind] = useState<string>(kinds[0].one);
  const [city, setCity] = useState<string>(site.cities[0]);

  return (
    <div className="grid grid-cols-2 items-end gap-x-5 gap-y-4 bg-white/10 p-4 backdrop-blur-md sm:grid-cols-[1.4fr_1fr_auto] sm:pl-6">
      <label className="border-b border-white/40 focus-within:border-white">
        <span className="block text-sm text-white/75">I&apos;m looking for</span>
        <select value={kind} onChange={(event) => setKind(event.target.value)} className={select}>
          {kinds.map((item) => <option key={item.id} value={item.one} className="bg-ash">{item.one}</option>)}
        </select>
      </label>
      <label className="border-b border-white/40 focus-within:border-white">
        <span className="block text-sm text-white/75">in</span>
        <select value={city} onChange={(event) => setCity(event.target.value)} className={select}>
          {site.cities.map((item) => <option key={item} className="bg-ash">{item}</option>)}
        </select>
      </label>
      <a href={whatsappMessage(`Hello Darlington, I'm looking for ${kind} in ${city}.`)} className="button button-clay col-span-2 min-h-14 justify-center gap-3 sm:col-span-1">
        Ask <ArrowRight aria-hidden className="size-5" />
      </a>
    </div>
  );
}
