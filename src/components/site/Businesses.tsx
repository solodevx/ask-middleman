import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brands } from "@/config/site";

export function Businesses() {
  return (
    <section id="businesses" className="scroll-mt-16 bg-coal px-5 py-20 lg:px-16 lg:py-28">
      <h2 className="wide max-w-3xl text-4xl leading-tight sm:text-5xl">What are you looking for?</h2>
      <div className={`mt-10 grid gap-4 ${brands.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {brands.map((brand) => (
          <Link key={brand.href} href={brand.href} className="door reveal group relative flex min-h-[400px] flex-col justify-between overflow-hidden bg-ash p-6 lg:min-h-[520px] lg:p-9">
            <Image src={brand.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="photo object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/75" />
            <span className="relative flex min-h-24 items-start justify-between gap-6">
              {brand.logo ? (
                <Image src={brand.logo.src} alt="" width={brand.logo.width} height={brand.logo.height} className="h-24 w-auto lg:h-28" />
              ) : (
                <span />
              )}
              <ArrowUpRight aria-hidden className="size-8 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
            <span className="relative">
              <span className="wide block text-2xl leading-tight sm:text-3xl">{brand.name}</span>
              <span className="mt-2 block text-lg text-white/85">{brand.line}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
