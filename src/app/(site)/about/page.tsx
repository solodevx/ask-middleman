import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceholderTag } from "@/components/site/PlaceholderTag";
import { Title } from "@/components/site/Title";
import { brands, site, socials } from "@/config/site";
import { about } from "@/data/home";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="relative isolate overflow-hidden bg-ash pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="smoke" aria-hidden />
      <div className="lg:grid lg:grid-cols-[41vw_1fr] lg:items-center">
        {/* The frame is shorter than the photo, so the head rises out of it */}
        <div className="relative mx-5 mt-10 lg:mx-0 lg:ml-16 lg:mt-0">
          <div className="absolute inset-x-0 bottom-0 top-[14%] bg-clay" />
          <div className="relative overflow-hidden">
            <Image
              src="/placeholders/man-about.webp"
              alt={site.showPlaceholderTags ? "Placeholder portrait of a man holding his tie" : `Portrait of ${site.owner}`}
              width={812}
              height={1235}
              priority
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="mx-auto h-auto w-[86%]"
            />
          </div>
          <PlaceholderTag className="absolute left-3 top-[15%] !text-ink" />
        </div>
        <div className="relative z-10 px-5 lg:pr-16">
          <Title as="h1" lines={["Darlington"]} className="-mt-[7vw] text-[13.6vw] lg:-ml-[8vw] lg:mt-0 lg:text-[min(8vw,7.6rem)]" />
          <div className="max-w-[34rem] lg:pl-4">
            <p className="mt-3 text-lg text-white/85">Property broker, the person behind Ask Middleman</p>
            <p className="mt-8 leading-relaxed text-white/85">{about.first}</p>
            <p className="mt-5 leading-relaxed text-white/85">{about.second}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={site.whatsapp} className="button button-clay">Ask on WhatsApp</a>
              {socials.map((social) => (
                <a key={social.label} href={social.href} className="text-link">{social.label}</a>
              ))}
            </div>
            <ul className="mt-12 border-t border-line">
              {brands.map((brand) => (
                <li key={brand.href}>
                  <Link href={brand.href} className="group flex min-h-16 flex-wrap items-center justify-between gap-x-6 border-b border-line py-4">
                    <span className="font-display text-2xl group-hover:underline">{brand.name}</span>
                    <span className="text-white/75">{brand.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
