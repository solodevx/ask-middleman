"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { story } from "@/data/home";

const FRAME_WIDTH = 359;
const FRAME_HEIGHT = 600;
const FRAMES = 24;
const COLUMNS = 6;
const ROWS = 4;
// How far one full walk cycle carries him, as a share of his own height
const STRIDE = 0.86;
// These letters pass in front of him, the rest stay behind
const FRONT_LETTERS = new Set([1, 4, 7]);

export function WalkingStory() {
  const trackRef = useRef<HTMLElement>(null);
  const manRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const letters = [...story.title.toUpperCase()];

  useEffect(() => {
    const track = trackRef.current;
    const man = manRef.current;
    const back = backRef.current;
    const front = frontRef.current;
    if (!track || !man || !back || !front) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;
    let shown = -1;

    const draw = () => {
      request = 0;
      const box = track.getBoundingClientRect();
      const room = box.height - window.innerHeight;
      const raw = still.matches || room <= 0 ? 0.5 : -box.top / room;
      const progress = Math.min(1, Math.max(0, raw));
      const width = man.offsetWidth;
      const height = man.offsetHeight;
      const x = -width * 0.55 + progress * (track.clientWidth + width * 0.1);
      const step = still.matches ? 4 : Math.floor((x / (height * STRIDE)) * FRAMES);
      const frame = ((step % FRAMES) + FRAMES) % FRAMES;

      man.style.transform = `translate3d(${x}px, 0, 0)`;
      const spare = track.clientWidth - back.offsetWidth;
      const slide = spare < 0 ? 20 + progress * (spare - 40) : spare / 2 + (0.5 - progress) * 50;
      back.style.transform = `translate3d(${slide}px, 0, 0)`;
      front.style.transform = `translate3d(${slide}px, 0, 0)`;
      if (frame !== shown) {
        shown = frame;
        const column = frame % COLUMNS;
        const row = Math.floor(frame / COLUMNS);
        man.style.backgroundPosition = `${(column / (COLUMNS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`;
      }
    };
    const queue = () => {
      request ||= requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      still.removeEventListener("change", queue);
    };
  }, []);

  const word = (layer: "back" | "front") =>
    letters.map((letter, index) => (
      <span key={index} className={layer === "front" && !FRONT_LETTERS.has(index) ? "invisible" : undefined}>
        {letter}
      </span>
    ));

  return (
    <section ref={trackRef} className="walk-track bg-paper text-ink">
      <div className="walk-stage">
        <h2 className="sr-only">Meet {story.title}</h2>
        <div ref={backRef} aria-hidden className="walk-word wide text-[#c3c0ba]">
          {word("back")}
        </div>
        <div
          ref={manRef}
          aria-hidden
          className="walk-man"
          style={{ "--frame-ratio": FRAME_WIDTH / FRAME_HEIGHT } as React.CSSProperties}
        >
          <span className="walk-shadow" />
        </div>
        <div ref={frontRef} aria-hidden className="walk-word wide z-[3] text-[#c3c0ba]">
          {word("front")}
        </div>
        <div className="absolute inset-x-5 bottom-8 z-[4] flex flex-col gap-5 sm:max-w-md lg:bottom-9 lg:left-auto lg:right-16">
          <p className="-mb-3 text-xl font-bold lg:text-2xl">{story.lead}</p>
          <p className="text-[17px] leading-relaxed lg:text-lg">{story.text}</p>
          <Link href="/about" className="flex min-h-12 w-fit items-center bg-ink px-6 font-semibold text-white hover:bg-smoke">
            Read his story
          </Link>
        </div>
      </div>
    </section>
  );
}
