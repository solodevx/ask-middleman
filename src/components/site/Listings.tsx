import Image from "next/image";
import Link from "next/link";
import { Title } from "@/components/site/Title";
import { allSamples, homePicks, hrefOf, priceOf, typeName } from "@/data/listings";

export function Listings() {
  return (
    <section className="panelled overflow-hidden px-5 py-12 lg:px-16 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <Title lines={["Available now"]} className="text-[9.5vw] lg:text-[min(3.8vw,3.6rem)]" />
        <p className="max-w-[20rem] leading-relaxed text-white/85">One piece of land, one house and one suite, picked from both businesses.</p>
      </div>
      <ul className="mt-7 grid gap-x-6 gap-y-9 md:grid-cols-3 lg:mt-9">
        {homePicks.map((listing) => (
          <li key={listing.slug}>
            <Link href={hrefOf(listing)} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden bg-smoke md:aspect-[4/5]">
                <Image src={listing.images[0]} alt="" fill sizes="(min-width: 768px) 65vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-0 top-0 bg-clay px-4 py-2 text-[15px] font-semibold text-ink">{typeName(listing)}</span>
              </span>
              <span className="mt-5 block text-xl font-semibold leading-snug group-hover:underline">{listing.title}</span>
              <span className="mt-1.5 block text-white/80">{listing.city}, {listing.brief}</span>
              <span className="mt-1.5 block font-semibold">{priceOf(listing)}{allSamples ? " (sample)" : ""}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
