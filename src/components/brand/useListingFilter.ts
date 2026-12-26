"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { BrandId } from "@/config/brands";
import { site } from "@/config/site";
import { amountFor, carMakes, dealNames, listingsOf, types, type Deal } from "@/data/listings";

export type Filter = { words: string; deal: Deal | ""; make: string; type: string; city: string; max: number; sort: "new" | "low" | "high" };
const empty: Filter = { words: "", deal: "", make: "", type: "", city: "", max: 0, sort: "new" };

export function useListingFilter(brand: BrandId) {
  const params = useSearchParams();
  const [filter, setFilter] = useState<Filter>(() => {
    const type = params.get("type") ?? "";
    const city = params.get("city") ?? "";
    const deal = params.get("deal") ?? "";
    const make = params.get("make") ?? "";
    return {
      ...empty,
      deal: dealNames[brand].find((item) => item.id === deal)?.id ?? "",
      make: carMakes.find((item) => item.name === make)?.name ?? "",
      type: types[brand].some((item) => item.id === type) ? type : "",
      city: (site.cities as readonly string[]).includes(city) ? city : "",
    };
  });

  const all = useMemo(() => listingsOf(brand), [brand]);

  const matches = (skipCity = false) => {
    const words = filter.words.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter((item) => {
      const text = `${item.title} ${item.city} ${item.area} ${item.brief} ${item.type}`.toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        (!filter.deal || item.deals.includes(filter.deal)) &&
        (!filter.make || item.car?.make === filter.make) &&
        (!filter.type || item.type === filter.type) &&
        (skipCity || !filter.city || item.city === filter.city) &&
        (!filter.max || (amountFor(item, filter.deal) ?? Infinity) <= filter.max)
      );
    });
  };

  const shown = matches();
  if (filter.sort !== "new") {
    const way = filter.sort === "low" ? 1 : -1;
    // Listings without a price always go last
    shown.sort((a, b) => {
      const one = amountFor(a, filter.deal);
      const two = amountFor(b, filter.deal);
      return one === null ? 1 : two === null ? -1 : (one - two) * way;
    });
  }

  const counts: Record<string, number> = {};
  for (const item of matches(true)) counts[item.city] = (counts[item.city] ?? 0) + 1;

  return {
    filter,
    shown,
    counts,
    set: (change: Partial<Filter>) => setFilter((now) => ({ ...now, ...change })),
    clear: () => setFilter(empty),
    active: Boolean(filter.words || filter.deal || filter.make || filter.type || filter.city || filter.max),
  };
}
