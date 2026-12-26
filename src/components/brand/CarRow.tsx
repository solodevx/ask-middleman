import Image from "next/image";
import Link from "next/link";
import { allSamples, hrefOf, priceOf, rentPrice, type Listing } from "@/data/listings";

// White cards with the car cut out of its background. The first one carries the colour
export function CarRow({ cars, rent = false, grid = false }: { cars: Listing[]; rent?: boolean; grid?: boolean }) {
  return (
    <ul className="car-row" data-grid={grid}>
      {cars.map((item) => {
        const showRent = rent && item.deals.includes("rent");
        const both = item.price !== null && item.deals.includes("rent");
        return (
          <li key={item.slug}>
            <Link href={hrefOf(item)} className="car-box group">
              <span className="block text-xl font-bold leading-tight tracking-tight lg:text-2xl">{item.title}</span>
              <span className="mt-1 block text-[15px] text-(--soft)">{item.car!.year}, {item.city}{allSamples && ", sample"}</span>
              <span className="car-box-picture"><Image src={item.car!.cut.src} alt="" width={item.car!.cut.width} height={item.car!.cut.height} sizes="(min-width: 1100px) 22vw, 70vw" className="car-box-car" /></span>
              <span className="flex items-end justify-between gap-3">
                <span className="font-semibold leading-snug tabular-nums">{showRent ? rentPrice(item) : priceOf(item)}{both && !showRent && <span className="block text-[15px] font-normal text-(--soft)">or {rentPrice(item)}</span>}</span>
                <span className="car-box-button">{showRent ? "Rent it" : "See it"}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
