"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Suspense, useState } from "react";
import { CarRow } from "@/components/brand/CarRow";
import { SearchBar } from "@/components/brand/SearchBar";
import { useListingFilter } from "@/components/brand/useListingFilter";
import { newTab, whatsappMessage } from "@/config/brands";
import { carMakes, types } from "@/data/listings";

const first = 8;
const doors = [
  { make: "Toyota", image: "/placeholders/car-land-cruiser.webp", focus: "46% 50%" },
  { make: "Mercedes-Benz", image: "/placeholders/car-glc.webp", focus: "52% 50%" },
  { make: "Lexus", image: "/placeholders/car-lx570.webp", focus: "72% 50%" },
  { make: "Porsche", image: "/placeholders/car-macan.webp", focus: "50% 50%" },
];

export function CarBrowser() {
  return <Suspense fallback={<div className="min-h-svh" />}><Browser /></Suspense>;
}

function Browser() {
  const { filter, shown, set, clear, active } = useListingFilter("cars");
  const [all, setAll] = useState(false);
  const list = active || all ? shown : shown.slice(0, first);
  const pills = [{ id: "", label: "All" }, ...types.cars];

  function pickMake(make: string) {
    set({ make });
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <div className="logo-row">
        <ul aria-label="Choose a make">
          {carMakes.map((make) => (
            <li key={make.name}>
              <button type="button" aria-pressed={filter.make === make.name} aria-label={`Show ${make.name}`} title={make.name} onClick={() => pickMake(make.name)}>
                <Image src={`/logos/${make.logo}.webp`} alt="" width={130} height={75} unoptimized className="h-9 w-auto max-w-20 object-contain lg:h-11 lg:max-w-24" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => pickMake("")} aria-label="Show every make" className="logo-all"><ArrowRight aria-hidden className="size-6" /></button>
      </div>

      <div className="search-wrap car-search"><SearchBar brand="cars" filter={filter} set={set} /></div>

      <section className="px-5 pt-14 lg:px-16 lg:pt-20">
        <h2 className="car-title">Start with a name</h2>
        <ul className="car-doors">
          {doors.map((door) => (
            <li key={door.make}>
              <button type="button" onClick={() => pickMake(door.make)} className="car-door group">
                <Image src={door.image} alt="" fill sizes="(min-width: 900px) 46vw, 90vw" style={{ objectPosition: door.focus }} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="car-door-name">{door.make}</span>
                <span className="car-door-arrow"><ArrowUpRight aria-hidden className="size-5" /></span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="results" className="mt-14 scroll-mt-16 bg-[#f2f3f5] px-5 py-14 lg:mt-20 lg:px-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <h2 className="car-title">{filter.make || "Cars people ask for"}</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Body type">
            {pills.map((pill) => <button key={pill.id} type="button" aria-pressed={filter.type === pill.id} onClick={() => set({ type: pill.id })} className="pill">{pill.label}</button>)}
          </div>
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} cars</p>
        <div className="mt-8"><CarRow cars={list} rent={filter.deal === "rent"} grid /></div>
        {shown.length === 0 && (
          <div className="border border-(--rule) bg-white p-8">
            <p className="text-xl font-bold">No car matches that yet.</p>
            <a href={whatsappMessage("Hello, I'm looking for a car I did not see on Pointier Autos: ")} {...newTab} className="button button-theme mt-5">Ask us to find it</a>
          </div>
        )}
        <div className="mt-8 flex justify-end">
          {active ? (
            <button type="button" onClick={clear} className="button button-theme">Show every car</button>
          ) : (
            <button type="button" onClick={() => setAll((now) => !now)} aria-expanded={all} className="button button-theme gap-2">{all ? "Show fewer" : `View all ${shown.length}`} <ArrowRight aria-hidden className="size-4" /></button>
          )}
        </div>
      </section>
    </>
  );
}
