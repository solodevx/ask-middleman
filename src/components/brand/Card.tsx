import Image from "next/image";
import Link from "next/link";
import { allSamples, hrefOf, priceOf, typeName, type Listing } from "@/data/listings";

export function CardPicture({ item, sizes, className = "" }: { item: Listing; sizes: string; className?: string }) {
  return (
    <span className={`relative block overflow-hidden bg-(--card) ${className}`}>
      <Image src={item.images[0]} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      <span className="absolute left-0 top-0 flex text-sm font-semibold">
        {item.sold && <span className="bg-[#8f1d14] px-3 py-1.5 text-white">Sold</span>}
        <span className="bg-(--accent) px-3 py-1.5 text-(--on-accent)">{typeName(item)}</span>
        {allSamples && <span className="bg-black/70 px-3 py-1.5 text-white">Sample</span>}
      </span>
    </span>
  );
}

export function Card({ item, sizes, shape = "aspect-[4/3]" }: { item: Listing; sizes: string; shape?: string }) {
  return (
    <Link href={hrefOf(item)} className="group block">
      <CardPicture item={item} sizes={sizes} className={shape} />
      <span className="mt-4 block text-xl font-bold tabular-nums">{priceOf(item)}</span>
      <span className="mt-1 block text-lg leading-snug group-hover:underline">{item.title}</span>
      <span className="mt-1 block text-[15px] text-(--soft)">{item.area}, {item.city}. {item.brief}</span>
    </Link>
  );
}
