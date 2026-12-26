import Image from "next/image";
import Link from "next/link";
import { Title } from "@/components/site/Title";
import { brands } from "@/config/site";

export function BrandRows() {
  return (
    <section id="businesses" aria-label="Businesses" className="scroll-mt-16 overflow-hidden bg-ash pb-24 pt-20 lg:pb-36 lg:pt-32">
      <div className="space-y-24 lg:space-y-36">
        {brands.map((brand, index) => {
          const flip = index % 2 === 0;
          return (
            <article key={brand.href} className={`flex flex-col lg:items-center ${flip ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              <div className={`relative aspect-[4/3] w-[88%] shrink-0 lg:aspect-[16/11] lg:w-[54vw] ${flip ? "self-end" : ""}`}>
                <Image src={brand.image} alt="" fill sizes="(min-width: 1024px) 54vw, 88vw" className="object-cover brightness-[0.82] grayscale" />
              </div>
              <div className={`relative z-10 -mt-[9vw] px-5 lg:mt-0 lg:flex-1 ${flip ? "lg:pl-16 lg:pr-0" : "lg:pl-0 lg:pr-16"}`}>
                <Title lines={brand.titleLines} className={`text-[12vw] lg:text-[min(5.9vw,5.6rem)] ${flip ? "lg:-mr-[14vw]" : "lg:-ml-[9vw]"}`} />
                <div className={flip ? "" : "lg:pl-[4vw]"}>
                  <p className="mt-6 max-w-[25rem] leading-relaxed text-white/85">{brand.text}</p>
                  <Link href={brand.href} className="button mt-7">{brand.action}</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
