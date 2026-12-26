"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Title } from "@/components/site/Title";
import { site } from "@/config/site";
import type { HomeListing } from "@/data/home";

export function ListingRow({ listings }: { listings: HomeListing[] }) {
  const rowRef = useRef<HTMLUListElement>(null);

  // Starts slightly along, so the cut-off card shows there is more on both sides
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) rowRef.current?.scrollTo({ left: 150, behavior: "instant" });
  }, []);

  const move = (direction: 1 | -1) => rowRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });

  if (listings.length === 0) return null;

  return (
    <section className="panelled overflow-hidden py-20 lg:py-28">
      <div className="flex flex-col gap-10 lg:flex-row-reverse lg:items-center lg:gap-14">
        <div className="px-5 lg:w-[33vw] lg:shrink-0 lg:pl-0 lg:pr-16">
          <Title lines={["Available", "now"]} className="text-[14vw] lg:text-[min(4.6vw,4.9rem)]" />
          <p className="mt-6 max-w-[22rem] leading-relaxed text-white/85">A few places from both businesses. See one you like, then ask me about it.</p>
          <div className="mt-7 flex items-center gap-3">
            <a href={site.whatsapp} className="button">Ask me</a>
            <button type="button" onClick={() => move(-1)} aria-label="Earlier listings" className="flex size-11 items-center justify-center hover:bg-white/10"><ArrowLeft aria-hidden strokeWidth={1.4} /></button>
            <button type="button" onClick={() => move(1)} aria-label="More listings" className="flex size-11 items-center justify-center hover:bg-white/10"><ArrowRight aria-hidden strokeWidth={1.4} /></button>
          </div>
        </div>
        <ul ref={rowRef} className="flex min-w-0 flex-1 gap-4 overflow-x-auto px-5 [scrollbar-width:none] lg:gap-6 lg:pl-0 lg:pr-0">
          {listings.map((listing) => (
            <li key={listing.title} className="w-[66vw] max-w-[290px] shrink-0">
              <Link href={listing.href} className="group block">
                <span className="relative block aspect-[4/5] overflow-hidden bg-smoke">
                  <Image src={listing.image} alt="" fill sizes="290px" className="object-cover brightness-90 transition duration-700 group-hover:scale-[1.03] group-hover:brightness-100" />
                </span>
                <span className="mt-4 block text-lg font-semibold leading-snug group-hover:underline">{listing.title}</span>
                <span className="mt-1 block text-[15px] text-white/75">{listing.sample ? "Sample, " : ""}{listing.place}, {listing.facts}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
