"use client";

import { Search } from "lucide-react";
import type { Filter } from "@/components/brand/useListingFilter";
import type { BrandId } from "@/config/brands";
import { site } from "@/config/site";
import { budgets, dealNames, listingsOf, money, types, type Deal } from "@/data/listings";

const placeholder: Record<BrandId, string> = {
  land: "Try fenced, or airport",
  stay: "Try pool, or Lekki",
  cars: "Try Camry, or white",
};
const budgetName: Record<Deal, Record<BrandId, string>> = {
  sale: { land: "Budget", stay: "Budget", cars: "Budget" },
  rent: { land: "Budget", stay: "Rent a year", cars: "Rent a day" },
  stay: { land: "Budget", stay: "Price a night", cars: "Budget" },
};
const makes = [...new Set(listingsOf("cars").map((item) => item.car!.make))];

type Props = { brand: BrandId; filter: Filter; set: (change: Partial<Filter>) => void };

export function SearchBar({ brand, filter, set }: Props) {
  // Which prices the budget box offers when nobody has chosen how they want it
  const deal: Deal = filter.deal || (brand === "stay" && filter.type !== "house" ? "stay" : "sale");
  const deals = dealNames[brand];

  return (
    <>
      {deals.length > 0 && (
        <div className="search-tabs" role="group" aria-label="How do you want it?">
          {[{ id: "" as const, label: "All" }, ...deals].map((item) => (
            <button key={item.id} type="button" aria-pressed={filter.deal === item.id} onClick={() => set({ deal: item.id, max: 0 })} className="search-tab">{item.label}</button>
          ))}
        </div>
      )}
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="search-bar"
      >
        <label className="search-field search-words">
          <span>Search</span>
          <input type="search" value={filter.words} onChange={(event) => set({ words: event.target.value })} placeholder={placeholder[brand]} />
        </label>
        {brand === "cars" ? (
          <label className="search-field">
            <span>Make</span>
            <select value={filter.make} onChange={(event) => set({ make: event.target.value })}>
              <option value="">All makes</option>
              {makes.map((make) => <option key={make}>{make}</option>)}
            </select>
          </label>
        ) : (
          <label className="search-field">
            <span>Type</span>
            <select value={filter.type} onChange={(event) => set({ type: event.target.value, max: 0 })}>
              <option value="">All types</option>
              {types[brand].map((type) => <option key={type.id} value={type.id}>{type.label}</option>)}
            </select>
          </label>
        )}
        <label className="search-field">
          <span>City</span>
          <select value={filter.city} onChange={(event) => set({ city: event.target.value })}>
            <option value="">All cities</option>
            {site.cities.map((city) => <option key={city}>{city}</option>)}
          </select>
        </label>
        <label className="search-field">
          <span>{budgetName[deal][brand]}</span>
          <select value={filter.max} onChange={(event) => set({ max: Number(event.target.value) })}>
            <option value={0}>Any</option>
            {budgets[brand][deal].map((amount) => <option key={amount} value={amount}>Up to {money(amount)}</option>)}
          </select>
        </label>
        <button type="submit" className="search-go"><Search aria-hidden className="size-5" /> Search</button>
      </form>
    </>
  );
}
