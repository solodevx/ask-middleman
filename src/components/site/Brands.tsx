import Image from "next/image";
import Link from "next/link";
import { EstateSlides } from "@/components/site/EstateSlides";
import { Title } from "@/components/site/Title";
import { newTab } from "@/config/brands";
import { site } from "@/config/site";

export function RealEstateBand() {
  return (
    <section className="overflow-hidden bg-paper py-12 text-ink lg:py-16">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-0">
        <div className="relative z-10 px-5 lg:w-[42vw] lg:shrink-0 lg:pl-16 lg:pr-0">
          <Title lines={["The Exclusive", "Middleman"]} className="text-[9.5vw] lg:text-[min(3.6vw,3.6rem)]" />
          <p className="mt-6 max-w-[26rem] text-lg leading-relaxed">
            Plots, acres, farmland and new estates. I help you check the papers and take you to see the place before you pay.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/exclusive-middleman" className="button button-clay">See land and estates</Link>
            <Link href="/exclusive-middleman?type=estate" className="text-link">New estates</Link>
          </div>
        </div>
        <div className="min-w-0 lg:flex-1"><EstateSlides /></div>
      </div>
    </section>
  );
}

export function SuitesBand() {
  return (
    <section className="bg-[#0d2019] text-[#ecdcc0] lg:grid lg:grid-cols-[1fr_58vw]">
      <div className="relative aspect-[4/3] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-[min(40vw,560px)]">
        <Image src="/placeholders/suite-light.webp" alt="Bedroom with tall curtains and a glass light" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-5 py-12 lg:py-16 lg:pl-16 lg:pr-12">
        <Title lines={["D'Orvane", "Suites"]} className="text-[9.5vw] lg:text-[min(3.6vw,3.6rem)]" />
        <p className="mt-6 max-w-[26rem] text-lg leading-relaxed">
          Furnished suites and apartments by the night, and finished houses to rent or buy. Send me your dates or your budget.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/dorvane-suites" className="button button-gold">See suites and houses</Link>
          <a href={site.whatsapp} {...newTab} className="text-link">Ask about dates</a>
        </div>
      </div>
    </section>
  );
}
