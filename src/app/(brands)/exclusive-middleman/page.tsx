import { Plus } from "lucide-react";
import type { Metadata } from "next";
import { BrandContact } from "@/components/brand/BrandContact";
import { EstatePlan } from "@/components/brand/EstatePlan";
import { LandHero } from "@/components/brand/Heroes";
import { Results } from "@/components/brand/Results";
import { SellStrip } from "@/components/brand/SellStrip";
import { Services } from "@/components/brand/Services";
import { LogoM } from "@/components/site/LogoM";
import { landQuestions, papers } from "@/data/brand-pages";

export const metadata: Metadata = {
  title: "The Exclusive Middleman, land and estates",
  description: "Search plots, acres, farmland and new estates in Edo, Lagos, Abuja and Ogun.",
};

// The hero picks one of its pictures at random each time the page is opened
export const dynamic = "force-dynamic";

const heading = "font-display text-4xl leading-tight lg:text-5xl";

export default function LandPage() {
  return (
    <>
      <LandHero />
      <Results brand="land" />
      <section id="layout" className="scroll-mt-16 bg-[#17382a] px-5 py-14 text-white lg:px-16 lg:py-20">
        <h2 className={heading}>New estates, plot by plot</h2>
        <p className="mb-8 mt-3 max-w-[36rem] text-lg leading-relaxed text-white/90">See how the land is laid out, which plots are still free and how far the work has gone.</p>
        <EstatePlan />
      </section>
      <Services brand="land" title="What we do" />
      <section className="land-papers">
        <div>
          <h2 className={heading}>Know your papers</h2>
          <p className="mt-3 max-w-[26rem] text-lg leading-relaxed text-(--soft)">These are the names you will hear. Let a lawyer check them at the state land registry before any money moves.</p>
        </div>
        <ul>
          {papers.map((paper) => <li key={paper.title}><h3>{paper.title}</h3><p>{paper.text}</p></li>)}
        </ul>
      </section>
      <section id="about" className="land-about">
        <LogoM className="land-about-mark" />
        <div>
          <h2 className={heading}>About The Exclusive Middleman</h2>
          <p>We stand between the person selling the land and the person buying it. We are brokers, so the land is never ours. Our work is to find it, look at it closely, and make sure both sides know what they are signing.</p>
          <p>We deal in plots, acres, farmland and plots inside new estates, in Edo, Lagos, Abuja and Ogun.</p>
        </div>
      </section>
      <section className="grid gap-8 px-5 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:px-16 lg:py-20">
        <h2 className={heading}>Questions people ask</h2>
        <div className="border-t border-(--rule-strong)">
          {landQuestions.map((item) => (
            <details key={item.question} name="land-questions" className="group border-b border-(--rule-strong)">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}<Plus aria-hidden className="size-5 shrink-0 text-(--accent) transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[40rem] pb-6 pr-8 leading-relaxed text-(--soft)">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <SellStrip title="Have land to sell?" text="Send the location, the papers you have and your price. We will tell you if we can sell it." button="Sell your land" message="Hello Darlington, I have land I want to sell." />
      <BrandContact brand="land" />
    </>
  );
}
