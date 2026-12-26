"use client";

import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-(--card) lg:aspect-[16/10]">
        <Image key={images[index]} src={images[index]} alt={`${title}, picture ${index + 1} of ${images.length}`} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="gallery-main object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {images.map((image, position) => (
            <button key={image} type="button" onClick={() => setIndex(position)} aria-label={`Show picture ${position + 1}`} aria-pressed={position === index} className="relative aspect-[3/2] overflow-hidden outline-offset-2 aria-pressed:ring-3 aria-pressed:ring-(--accent)">
              <Image src={image} alt="" fill sizes="20vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
