"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { SearchBar } from "@/components/brand/SearchBar";
import { useListingFilter } from "@/components/brand/useListingFilter";
import { newTab, whatsappMessage } from "@/config/brands";
import { allSamples, hrefOf, listingsOf, priceOf, rentPrice, types } from "@/data/listings";

const makes = [...new Set(listingsOf("cars").map((item) => item.car!.make))];
const first = 7;

export function CarBrowser() {
  return <Suspense fallback={<div className="min-h-svh" />}><Browser /></Suspense>;
}

function Browser() {
  const { filter, shown, set, clear, active } = useListingFilter("cars");
  const [all, setAll] = useState(false);
  const list = active || all ? shown : shown.slice(0, first);
  const pills = [{ id: "", label: "All" }, ...types.cars];

  return (
    <>
      <div className="search-wrap"><SearchBar brand="cars" filter={filter} set={set} /></div>
      <ul className="make-row" aria-label="Makes">
        {makes.map((make) => (
          <li key={make}><button type="button" aria-pressed={filter.make === make} onClick={() => set({ make: filter.make === make ? "" : make })}>{make}</button></li>
        ))}
      </ul>

      <section id="results" className="scroll-mt-20 px-5 pb-14 pt-10 lg:px-16 lg:pb-20 lg:pt-14">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2 className="car-title">Our cars</h2>
          <p className="mt-3 text-lg text-(--soft)">The cars Nigerians ask for most. Buy one, or take it for a day.</p>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Body type">
          {pills.map((pill) => <button key={pill.id} type="button" aria-pressed={filter.type === pill.id} onClick={() => set({ type: pill.id })} className="pill">{pill.label}</button>)}
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} cars</p>
        <ul className="fleet">
          {list.map((item) => (
            <li key={item.slug} className="fleet-item">
              <Link href={hrefOf(item)} className="group block">
                <span className="fleet-picture">
                  <Image src={item.images[0]} alt="" fill sizes="(min-width: 1100px) 32vw, (min-width: 700px) 48vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 flex gap-1.5 text-sm font-semibold">
                    {item.deals.map((deal) => <span key={deal} className="rounded-full bg-white px-3 py-1 text-ink">{deal === "sale" ? "Sale" : "Rent"}</span>)}
                  </span>
                </span>
                <span className="mt-3 block text-lg font-bold leading-snug">{item.title}</span>
                <span className="block tabular-nums">{priceOf(item)}{item.price !== null && item.deals.includes("rent") && <span className="block text-(--soft)">or {rentPrice(item)}</span>}</span>
                <span className="block text-[15px] text-(--soft)">{item.car!.year}, {item.city}{allSamples && ", sample"}</span>
              </Link>
            </li>
          ))}
        </ul>
        {shown.length === 0 && (
          <div className="mt-10 text-center">
            <p className="text-xl font-semibold">No car matches that yet.</p>
            <a href={whatsappMessage("Hello, I'm looking for a car I did not see on Pointier Autos: ")} {...newTab} className="button button-theme mt-5">Ask us to find it</a>
          </div>
        )}
        <div className="mt-9 text-center">
          {active ? (
            <button type="button" onClick={clear} className="text-link">Clear the search</button>
          ) : (
            <button type="button" onClick={() => setAll((now) => !now)} aria-expanded={all} className="show-all">{all ? "Show fewer" : `Show all ${shown.length} cars`} <ArrowRight aria-hidden className={`size-5 transition-transform ${all ? "-rotate-90" : ""}`} /></button>
          )}
        </div>
      </section>
    </>
  );
}
