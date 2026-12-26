"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const size = { width: 1390, height: 858, sizes: "(min-width: 900px) 60vw, 104vw" };

// The house is dark until you point at it. On a phone the lights come on when it is on the screen
export function FooterHouse() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const watcher = new IntersectionObserver(([entry]) => setLit(entry.isIntersecting), { rootMargin: "0px 0px -35% 0px", threshold: 0.35 });
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={ref} className="footer-house" data-lit={lit} aria-hidden>
      <span className="house-glow" />
      <Image src="/placeholders/house-dark.webp" alt="" {...size} className="house-dark" />
      <Image src="/placeholders/house-cut.webp" alt="" {...size} className="house-lit" />
    </div>
  );
}
