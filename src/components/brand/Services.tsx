import { BedDouble, CalendarDays, FileCheck2, Footprints, HandCoins, House, KeyRound, LandPlot, Map as MapIcon, Repeat2, Tractor, Wrench, type LucideIcon } from "lucide-react";
import type { BrandId } from "@/config/brands";
import { services } from "@/data/brand-pages";

const icons: Record<string, LucideIcon> = { plot: LandPlot, farm: Tractor, map: MapIcon, papers: FileCheck2, walk: Footprints, sell: HandCoins, bed: BedDouble, calendar: CalendarDays, key: KeyRound, house: House, wrench: Wrench, swap: Repeat2 };

export function Services({ brand, title }: { brand: BrandId; title: string }) {
  return (
    <section id="services" className="services" data-brand={brand}>
      <h2 className={brand === "cars" ? "sr-only" : "font-display text-4xl leading-tight lg:text-5xl"}>{title}</h2>
      <ul>
        {services[brand].map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title}>
              <Icon aria-hidden strokeWidth={1.4} className="service-icon" />
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
