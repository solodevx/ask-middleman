import Image from "next/image";
import Link from "next/link";
import { picks } from "@/data/home";

export function Picks() {
  return (
    <section className="bg-paper px-5 pb-20 text-ink lg:px-16 lg:pb-28">
      <div className="border-t border-ink/20 pt-12 lg:pt-16">
        <h2 className="wide text-4xl leading-tight sm:text-5xl">Hand-picked by Darlington</h2>
        <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-3">
          {picks.map((pick) => (
            <Link key={pick.title} href={pick.href} className="reveal group block">
              <span className="relative block aspect-[4/3] overflow-hidden bg-stone">
                <Image src={pick.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                {pick.sample && <span className="absolute left-3 top-3 bg-ink px-3 py-1 text-sm font-medium text-white">Sample</span>}
              </span>
              <span className="mt-4 block text-[15px] text-ink/70">{pick.kind} in {pick.place}</span>
              <span className="mt-1 block text-xl font-bold leading-snug group-hover:underline">{pick.title}</span>
              <span className="mt-2 block text-ink/75">{pick.facts}</span>
              <span className="mt-1 block font-semibold">{pick.price}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
