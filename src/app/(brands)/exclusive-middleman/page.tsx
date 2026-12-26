import type { Metadata } from "next";
import { EstatePlan } from "@/components/brand/EstatePlan";
import { LandHero } from "@/components/brand/Heroes";
import { Results } from "@/components/brand/Results";
import { SellStrip } from "@/components/brand/SellStrip";

export const metadata: Metadata = {
  title: "The Exclusive Middleman, land and estates",
  description: "Search plots, acres, farmland and new estates in Benin, Lagos, Abuja and Ogun.",
};

const checks = [
  { title: "See the papers", text: "Ask for the survey plan and the title document, and keep a copy of each." },
  { title: "Have them checked", text: "Let a lawyer search the title at the state land registry before any money moves." },
  { title: "Walk the land", text: "Find the beacons, check the road, and ask the neighbours who owns it." },
];

export default function LandPage() {
  return (
    <>
      <LandHero />
      <Results brand="land" />
      <section id="layout" className="scroll-mt-16 bg-[#17382a] px-5 py-20 text-white lg:px-16 lg:py-28">
        <h2 className="max-w-3xl font-display text-[10vw] leading-[1.05] lg:text-[min(5vw,4.6rem)]">New estates, plot by plot</h2>
        <p className="mb-10 mt-4 max-w-[36rem] text-lg leading-relaxed text-white/90">See how the land is laid out, which plots are still free and how far the work has gone.</p>
        <EstatePlan />
      </section>
      <section className="px-5 py-20 lg:px-16 lg:py-28">
        <h2 className="font-display text-[10vw] leading-[1.05] lg:text-[min(5vw,4.6rem)]">Before you pay for land</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {checks.map((check) => (
            <li key={check.title} className="border-t-2 border-(--accent) pt-5">
              <h3 className="text-xl font-bold">{check.title}</h3>
              <p className="mt-2 leading-relaxed text-(--soft)">{check.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <SellStrip title="Have land to sell?" text="Send the location, the papers you have and your price. Darlington will tell you if he can sell it." button="Sell your land" message="Hello Darlington, I have land I want to sell." />
    </>
  );
}
