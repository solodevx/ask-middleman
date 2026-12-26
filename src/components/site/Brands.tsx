import Image from "next/image";
import Link from "next/link";
import { EstateSlides } from "@/components/site/EstateSlides";
import { Title } from "@/components/site/Title";
import { site } from "@/config/site";

export function RealEstateBand() {
  return (
    <section className="overflow-hidden bg-paper py-20 text-ink lg:py-28">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-0">
        <div className="relative z-10 px-5 lg:w-[42vw] lg:shrink-0 lg:pl-16 lg:pr-0">
          <Title lines={["The Exclusive", "Middleman"]} className="text-[11.6vw] lg:text-[min(4.7vw,5rem)]" />
          <p className="mt-6 max-w-[26rem] text-lg leading-relaxed">
            Plots, acres, finished houses and new estates. I help you check the papers and take you to see the place before you pay.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/real-estate" className="button button-clay">See land and houses</Link>
            <Link href="/real-estate?type=estate" className="text-link">New estates</Link>
          </div>
        </div>
        <div className="min-w-0 lg:flex-1"><EstateSlides /></div>
      </div>
    </section>
  );
}

export function SuitesBand() {
  return (
    <section className="overflow-hidden bg-[#0d2019] py-20 text-[#ecdcc0] lg:py-28">
      <div className="flex flex-col lg:flex-row lg:items-center">
        <div className="relative w-[94%] shrink-0 lg:w-[56vw]">
          <div className="relative aspect-[16/10]">
            <Image src="/placeholders/suite-light.webp" alt="Bedroom with tall curtains and a glass light" fill sizes="(min-width: 1024px) 56vw, 94vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-10 right-[8%] hidden aspect-square w-[30%] border-8 border-[#0d2019] lg:block">
            <Image src="/placeholders/suite-grey.webp" alt="Dark bedroom with a pale bed" fill sizes="18vw" className="object-cover" />
          </div>
        </div>
        <div className="relative z-10 px-5 lg:flex-1 lg:pl-0 lg:pr-16">
          <Title lines={["D'Orvane", "Suites"]} className="-mt-[8vw] text-[15vw] lg:-ml-[5vw] lg:mt-0 lg:text-[min(7.4vw,7rem)]" />
          <div className="lg:pl-[4vw]">
            <p className="mt-6 max-w-[26rem] text-lg leading-relaxed">
              Furnished apartments for a night, a week or longer. Send me your dates and I will tell you what is free.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/suites" className="button button-gold">See the suites</Link>
              <a href={site.whatsapp} className="text-link">Ask about dates</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
