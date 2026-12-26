import { CalendarDays, FileCheck2, Repeat2, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CarBrowser } from "@/components/brand/CarBrowser";
import { CarRow } from "@/components/brand/CarRow";
import { CarStage } from "@/components/brand/CarStage";
import { newTab, whatsappMessage } from "@/config/brands";
import { findListing } from "@/data/listings";

export const metadata: Metadata = {
  title: "Pointier Autos, cars to buy or rent",
  description: "Toyota, Lexus, Honda and Range Rover in Lagos, Benin, Abuja and Ogun. Buy one, or rent it by the day.",
};

const pick = (slugs: string[]) => slugs.map((slug) => findListing("cars", slug)!);
const features = [
  { Icon: Wrench, title: "Bring your mechanic", text: "Check the engine, the body and the road test." },
  { Icon: FileCheck2, title: "See the papers", text: "Customs papers and ownership, before you pay." },
  { Icon: CalendarDays, title: "Rent by the day", text: "A day, a week, or as long as you need it." },
  { Icon: Repeat2, title: "Sell or swap yours", text: "Send pictures and we look for the next owner." },
];

export default function CarsPage() {
  return (
    <>
      <section className="car-hero">
        <div className="car-hero-text">
          <h1>Cars to buy or rent in Nigeria</h1>
          <p>Pointier Autos finds you the car, lets you inspect it, and sees the deal through.</p>
        </div>
        <Image src="/placeholders/cut-accord.webp" alt="Black Honda Accord" width={1000} height={491} priority sizes="(min-width: 900px) 62vw, 105vw" className="car-hero-car" />
      </section>
      <CarBrowser />
      <section className="px-5 pb-14 lg:px-16 lg:pb-20" aria-label="A closer look">
        <CarStage cars={pick(["lexus-rx-350", "land-cruiser", "toyota-camry", "toyota-hilux"])} />
      </section>
      <section className="bg-[#f3f3f3] px-5 py-14 lg:px-16 lg:py-20">
        <h2 className="car-title">Rent one this week</h2>
        <div className="mt-8"><CarRow cars={pick(["lexus-lx-570", "toyota-highlander", "honda-civic", "range-rover-sport"])} rent /></div>
      </section>
      <section className="overflow-hidden px-5 py-14 lg:px-16 lg:py-20">
        <h2 className="car-title">How we do it</h2>
        <ul className="steps">
          {features.map(({ Icon, title, text }) => (
            <li key={title}>
              <Icon aria-hidden className="size-7" />
              <h3 className="mt-10 text-xl font-bold leading-tight">{title}</h3>
              <p className="mt-2 text-(--soft)">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="px-5 pb-10 lg:px-16 lg:pb-14">
        <div className="car-end">
          <h2 className="car-title">Drive with Pointier</h2>
          <p className="mx-auto mt-3 max-w-[30rem] text-lg text-white/85">Tell us the car and your budget, or send the one you want to sell.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={whatsappMessage("Hello, I'm looking for a car. My budget is: ")} {...newTab} className="button">Find me a car</a>
            <a href={whatsappMessage("Hello Darlington, I have a car I want to sell.")} {...newTab} className="button button-line">Sell my car</a>
          </div>
        </div>
      </section>
    </>
  );
}
