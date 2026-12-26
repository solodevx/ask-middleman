"use client";

import { MapPin, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Title } from "@/components/site/Title";
import { newTab, whatsappMessage } from "@/config/brands";
import { places } from "@/data/places";

export function Cities() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const place = places[index];

  useEffect(() => {
    if (!playing || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((now) => (now + 1) % places.length), 5000);
    return () => clearInterval(timer);
  }, [playing, held]);

  return (
    <section className="places">
      {places.map((item, position) => (
        <div key={item.name} className="place-photo" data-on={position === index}>
          <Image src={item.image} alt={position === index ? item.landmark : ""} fill sizes="100vw" className="object-cover" style={{ objectPosition: item.focus }} />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/25" />
      <div className="flex min-h-[34rem] flex-col justify-between px-5 py-12 lg:min-h-[38rem] lg:px-16 lg:py-16">
        <div>
          <Title lines={["Where I work"]} className="text-[9.5vw] lg:text-[min(3.8vw,3.6rem)]" />
          <ul className="mt-8 w-fit" onPointerLeave={() => setHeld(false)}>
            {places.map((item, position) => (
              <li key={item.name}>
                <a
                  href={whatsappMessage(`Hello Darlington, what do you have in ${item.name}?`)}
                  {...newTab}
                  onPointerEnter={(event) => { if (event.pointerType !== "mouse") return; setIndex(position); setHeld(true); }}
                  onFocus={() => setIndex(position)}
                  data-on={position === index}
                  className="place-name"
                >
                  <span aria-hidden className="place-mark" />{item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-[24rem] text-white">Choose one to ask me what I have there.</p>
          <div className="flex items-center gap-3 text-[15px]">
            <MapPin aria-hidden className="size-5 shrink-0 text-clay" />
            <p>{place.landmark}<a href={place.source} {...newTab} className="block text-[13px] text-white/80 underline underline-offset-2">Photo: {place.credit}</a></p>
            <button type="button" onClick={() => setPlaying((now) => !now)} aria-label={playing ? "Stop the pictures" : "Play the pictures"} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/50">
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
