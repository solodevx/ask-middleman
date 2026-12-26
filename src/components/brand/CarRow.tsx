import Image from "next/image";
import Link from "next/link";
import { hrefOf, priceOf, rentPrice, type Listing } from "@/data/listings";

// White cards with the car cut out of its background. The first one carries the colour
export function CarRow({ cars, rent = false }: { cars: Listing[]; rent?: boolean }) {
  return (
    <ul className="car-row">
      {cars.map((item) => (
        <li key={item.slug}>
          <Link href={hrefOf(item)} className="car-box group">
            <span className="block text-2xl font-bold leading-tight tracking-tight">{item.car!.make}<span className="block">{item.car!.model}</span></span>
            <span className="car-box-picture"><Image src={item.car!.cut.src} alt="" width={item.car!.cut.width} height={item.car!.cut.height} sizes="(min-width: 1100px) 22vw, 70vw" className="car-box-car" /></span>
            <span className="flex items-center justify-between gap-3">
              <span className="font-semibold tabular-nums">{rent ? rentPrice(item) : priceOf(item)}</span>
              <span className="car-box-button">{rent ? "Rent it" : "See it"}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
