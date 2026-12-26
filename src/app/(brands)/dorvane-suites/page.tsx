import type { Metadata } from "next";
import Image from "next/image";
import { StayHero } from "@/components/brand/Heroes";
import { Results } from "@/components/brand/Results";
import { SellStrip } from "@/components/brand/SellStrip";
import { Title } from "@/components/site/Title";
import { whatsappMessage, newTab } from "@/config/brands";

export const metadata: Metadata = {
  title: "D'Orvane Suites, suites, apartments and houses",
  description: "Furnished suites and apartments by the night, and houses to buy or rent, in Benin, Lagos and Abuja.",
};

export default function StayPage() {
  return (
    <>
      <StayHero />
      <Results brand="stay" />
      <section className="overflow-hidden pb-20 lg:pb-28">
        <div className="relative h-[70vw] max-h-[640px] lg:h-[44vw]">
          <Image src="/placeholders/room-plants.webp" alt="Sunlit sitting room with plants and a leather sofa" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="relative z-10 px-5 lg:px-16">
          <Title lines={["Stay longer"]} className="-mt-[7vw] text-[13vw] lg:-mt-[5.5vw] lg:text-[min(9vw,8.6rem)]" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-[34rem] text-lg leading-relaxed text-(--soft)">Coming for work, a wedding or a month at home? Ask for the weekly or monthly price.</p>
            <a href={whatsappMessage("Hello, I'd like the price for a longer stay at D'Orvane Suites.")} {...newTab} className="button button-theme">Ask for a longer stay</a>
          </div>
        </div>
      </section>
      <SellStrip title="Own a house or an apartment?" text="Sell it through D'Orvane, or let it out by the night. Send pictures and the location to begin." button="List your home" message="Hello Darlington, I have a house or apartment I want to list with D'Orvane." />
    </>
  );
}
