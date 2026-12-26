"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Card, CardPicture } from "@/components/brand/Card";
import { NigeriaMap } from "@/components/brand/NigeriaMap";
import { SearchBar } from "@/components/brand/SearchBar";
import { useListingFilter } from "@/components/brand/useListingFilter";
import { brandById, whatsappMessage, type BrandId, newTab } from "@/config/brands";
import { hrefOf, priceOf, rentPrice, type Listing } from "@/data/listings";

type Shown = Exclude<BrandId, "cars">;
const things: Record<Shown, [string, string]> = { land: ["place", "places"], stay: ["home", "homes"] };

export function Results({ brand }: { brand: Shown }) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <Browser brand={brand} />
    </Suspense>
  );
}

function Browser({ brand }: { brand: Shown }) {
  const { filter, shown, counts, set, clear, active } = useListingFilter(brand);
  const [one, many] = things[brand];

  const list = shown.length > 0 && (
    <>
      {brand === "land" && (
        <ul className="grid gap-x-6 gap-y-11 sm:grid-cols-2">
          {shown.map((item) => <li key={item.slug}><Card item={item} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" /></li>)}
        </ul>
      )}
      {brand === "stay" && (
        <ul className="grid gap-4 md:grid-cols-2">
          {shown.map((item) => <li key={item.slug} className="md:last:odd:col-span-2"><StayTile item={item} /></li>)}
        </ul>
      )}
    </>
  );

  const nothing = shown.length === 0 && (
    <div className="border border-(--rule) p-8">
      <p className="text-xl font-semibold">Nothing matches that yet.</p>
      <p className="mt-2 text-(--soft)">Tell Darlington what you want and he will look for it.</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href={whatsappMessage(`${brandById[brand].ask} I could not find what I want. I'm looking for: `)} {...newTab} className="button button-theme">Ask on WhatsApp</a>
        <button type="button" onClick={clear} className="text-link">Clear the search</button>
      </div>
    </div>
  );

  return (
    <>
      <div className="search-wrap"><SearchBar brand={brand} filter={filter} set={set} /></div>
      <section id="results" aria-label="Listings" className="scroll-mt-20 px-5 pb-20 pt-10 lg:px-16 lg:pb-28 lg:pt-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-(--rule) pb-4">
          <p aria-live="polite" className="text-lg font-semibold">
            {shown.length} {shown.length === 1 ? one : many}{filter.city && ` in ${filter.city}`}
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            {active && <button type="button" onClick={clear} className="text-link">Clear the search</button>}
            <label className="flex min-h-11 items-center gap-2">
              Sort
              <select value={filter.sort} onChange={(event) => set({ sort: event.target.value as typeof filter.sort })} className="min-h-11 cursor-pointer bg-transparent font-semibold [&>option]:text-black">
                <option value="new">Newest</option>
                <option value="low">Lowest price</option>
                <option value="high">Highest price</option>
              </select>
            </label>
          </div>
        </div>
        {brand === "land" ? (
          <div className="grid gap-12 lg:grid-cols-[1fr_31vw]">
            <div className="order-2 lg:order-1">{list}{nothing}</div>
            <div className="order-1 lg:order-2"><div className="lg:sticky lg:top-24"><NigeriaMap counts={counts} city={filter.city} onPick={(city) => set({ city })} /></div></div>
          </div>
        ) : (
          <>{list}{nothing}</>
        )}
      </section>
    </>
  );
}

// On a laptop the details slide up when you point at the picture. On a phone they always show
function StayTile({ item }: { item: Listing }) {
  return (
    <Link href={hrefOf(item)} className="stay-tile group">
      <CardPicture item={item} sizes="(min-width: 768px) 47vw, 92vw" className="h-full" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07130f] via-[#07130f]/10 via-55% to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-5 lg:p-8">
        <span className="block max-w-[24rem] font-display text-3xl leading-tight lg:text-4xl">{item.title}</span>
        <span className="mt-2 block font-semibold">{priceOf(item)}{item.deals.includes("rent") && `, or rent for ${rentPrice(item)}`}</span>
        <span className="stay-more">
          <span>
            <span className="block pt-3">{item.area}, {item.city}. {item.brief}</span>
            <span className="mt-3 flex items-center gap-2 font-semibold">See inside <ArrowRight aria-hidden className="size-5" /></span>
          </span>
        </span>
      </span>
    </Link>
  );
}
