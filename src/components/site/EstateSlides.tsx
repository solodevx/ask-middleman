"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/placeholders/estate-road.webp", label: "New estate, roads going in" },
  { src: "/placeholders/plots-hill.webp", label: "Fenced land beside finished houses" },
  { src: "/placeholders/plots-red.webp", label: "Cleared land and laid-out plots" },
];

export function EstateSlides() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((now) => (now + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-stone lg:aspect-auto lg:h-[min(44vw,620px)]">
        <div className="flex h-full transition-transform duration-1000 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, position) => (
            <div key={slide.src} className="relative h-full w-full shrink-0" aria-hidden={position !== index}>
              <Image src={slide.src} alt={slide.label} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-h-14 items-center justify-between gap-4 pl-5 pr-5 text-ink lg:pl-0 lg:pr-16">
        <p className="text-[15px]">{slides[index].label}</p>
        <div className="flex items-center">
          {slides.map((slide, position) => (
            <button key={slide.src} type="button" onClick={() => { setIndex(position); setPlaying(false); }} aria-label={`Show picture ${position + 1}`} aria-current={position === index} className="group flex size-8 items-center justify-center">
              <span className="size-2.5 rounded-full border border-ink group-aria-[current=true]:bg-ink" />
            </button>
          ))}
          <button type="button" onClick={() => setPlaying((now) => !now)} aria-label={playing ? "Pause pictures" : "Play pictures"} className="flex size-10 items-center justify-center">
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
