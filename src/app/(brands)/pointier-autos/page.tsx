import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandContact } from "@/components/brand/BrandContact";
import { CarBrowser } from "@/components/brand/CarBrowser";
import { Services } from "@/components/brand/Services";
import { allSamples, findListing, hrefOf, rentPrice } from "@/data/listings";

export const metadata: Metadata = {
  title: "Pointier Autos, cars to buy or rent",
  description: "Toyota, Lexus, Honda, Mercedes-Benz and more in Edo, Lagos, Abuja and Ogun. Buy one, or rent it by the day.",
};

export default function CarsPage() {
  const star = findListing("cars", "range-rover-sport");
  return (
    <>
      <section className="car-hero">
        <span aria-hidden className="car-dots" />
        <div className="car-hero-text">
          <h1>Buy or rent a car in Nigeria</h1>
          <p>Pointier Autos finds you the car, lets you inspect it, and sees the deal through.</p>
        </div>
        <Image src="/placeholders/cut-hero-side.webp" alt="Blue BMW seen from the side" width={1228} height={375} priority sizes="(min-width: 900px) 66vw, 130vw" className="car-hero-car" />
      </section>
      <CarBrowser />
      <Services brand="cars" title="How we work" />
      {star?.car && (
        <section className="car-promo">
          <div className="relative z-10">
            <h2 className="car-title max-w-[34rem]">Take the {star.title} for the weekend</h2>
            <Link href={hrefOf(star)} className="button button-theme mt-7">See this car</Link>
          </div>
          <Image src={star.car.cut.src} alt={star.title} width={star.car.cut.width} height={star.car.cut.height} sizes="(min-width: 900px) 52vw, 96vw" className="car-promo-car" />
          <p className="car-promo-price"><strong>{rentPrice(star)}</strong>{allSamples && "sample price"}</p>
        </section>
      )}
      <section id="about" className="car-about">
        <h2 className="car-title">About Pointier</h2>
        <div>
          <p>Pointier Autos is a car broker. Somebody wants to sell, somebody wants to buy, and we bring them together without the stories.</p>
          <p>You see the car, your mechanic sees the car, and you read the papers. After that you decide. If you only need it for a few days, you can rent it.</p>
        </div>
      </section>
      <BrandContact brand="cars" />
    </>
  );
}
