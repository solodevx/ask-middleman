import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Title } from "@/components/site/Title";
import { kinds } from "@/config/enquiry";

export function Kinds() {
  return (
    <section id="looking-for" className="overflow-hidden bg-coal px-5 py-20 lg:px-16 lg:py-28">
      <Title lines={["Find your", "place"]} className="text-[13vw] lg:text-[min(6vw,5.6rem)]" />
      <div className="kinds mt-10 lg:mt-14">
        {kinds.map((kind) => (
          <Link key={kind.id} href={kind.href} className="kind group">
            <Image src={kind.image} alt="" fill sizes="(min-width: 1024px) 62vw, 95vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 lg:p-6">
              <span>
                <span className="block font-display text-[26px] leading-none lg:text-4xl">{kind.label}</span>
                <span className="mt-2 block text-[15px] leading-snug text-white/90">{kind.line}</span>
              </span>
              <ArrowRight aria-hidden className="hidden size-6 shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
