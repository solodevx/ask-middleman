"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { allSamples, hrefOf, priceOf, rentPrice, type Listing } from "@/data/listings";

// White half with the details, photo half, and the car standing across both
export function CarStage({ cars, links = false }: { cars: Listing[]; links?: boolean }) {
  const [index, setIndex] = useState(0);
  const item = cars[index];
  const { cut, make, model, year, mileage, seats } = item.car!;
  const sale = item.deals.includes("sale");
  const Name = links ? "p" : "h3";

  return (
    <div className="stage">
      <div className="stage-photo" key={item.slug}>
        <Image src={item.images[0]} alt="" fill priority={links} sizes="(min-width: 1100px) 70vw, 100vw" className="object-cover" />
      </div>
      <div className="stage-white" />
      <div className="stage-frame" key={`${item.slug}-car`}>
        <Image src={cut.src} alt={item.title} width={cut.width} height={cut.height} priority={links} sizes="(min-width: 1100px) 60vw, 95vw" className="stage-car" style={{ left: `${cut.left}%`, top: `${cut.top}%`, width: `${cut.size}%` }} />
      </div>
      <div className="stage-text" aria-live={links ? undefined : "polite"}>
        <p className="text-(--soft)">{make}{allSamples && ", sample listing"}</p>
        <Name className="stage-name">{model}</Name>
        <p className="mt-2 font-semibold">{sale ? priceOf(item) : `Rent ${rentPrice(item)}`}{sale && item.deals.includes("rent") && <span className="block font-normal text-(--soft)">or rent for {rentPrice(item)}</span>}</p>
        <dl className="stage-specs">
          <div><dt>Year</dt><dd>{year}</dd></div>
          <div><dt>Mileage</dt><dd>{mileage}</dd></div>
          <div><dt>Seats</dt><dd>{seats}</dd></div>
        </dl>
        {!links && <Link href={hrefOf(item)} className="stage-link">See this car <ArrowRight aria-hidden className="size-4" /></Link>}
      </div>
      <ul className="stage-thumbs">
        {cars.map((car, position) => {
          const inside = (
            <>
              <Image src={car.car!.cut.src} alt="" width={car.car!.cut.width} height={car.car!.cut.height} sizes="110px" className="h-10 w-full object-contain object-bottom" />
              <span className="stage-thumb-name">{car.car!.model}</span>
            </>
          );
          return (
            <li key={car.slug}>
              {links ? (
                <Link href={hrefOf(car)} aria-current={position === 0 ? "page" : undefined} className="stage-thumb">{inside}</Link>
              ) : (
                <button type="button" onClick={() => setIndex(position)} aria-current={position === index} aria-label={`Show the ${car.title}`} className="stage-thumb">{inside}</button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
