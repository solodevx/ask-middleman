import Image from "next/image";
import { whatsappMessage, newTab } from "@/config/brands";
import { site } from "@/config/site";

export function Cities() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/placeholders/lagos.webp" alt="Flats and an expressway in Lagos" fill sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />
      <div className="px-5 py-12 lg:px-16 lg:py-16">
        <h2 className="text-xl font-semibold">Where I work</h2>
        <ul className="mt-5 w-fit">
          {site.cities.map((city) => (
            <li key={city}>
              <a href={whatsappMessage(`Hello Darlington, what do you have in ${city}?`)} {...newTab} className="block py-1 font-display text-[15vw] uppercase leading-[1.05] transition-colors hover:text-clay lg:text-[min(7vw,6.4rem)]">
                {city}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[24rem] text-white/90">Choose a city to ask me what is available there.</p>
      </div>
    </section>
  );
}
