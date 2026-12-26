import type { Metadata } from "next";
import Image from "next/image";
import { PlaceholderTag } from "@/components/site/PlaceholderTag";
import { SocialIcons } from "@/components/site/SocialIcons";
import { newTab } from "@/config/brands";
import { site } from "@/config/site";
import { aboutPage } from "@/data/about";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="me">
        <div className="smoke" aria-hidden />
        <div className="me-panel">
          {/* The frame is shorter than the photo, so the head rises out of it and the body drops below the panel */}
          <div className="me-frame">
            <Image
              src="/placeholders/man-about.webp"
              alt={site.showPlaceholderTags ? "Placeholder portrait of a man holding his tie" : `Portrait of ${site.owner}`}
              width={812}
              height={1235}
              priority
              sizes="(min-width: 1024px) 34vw, 84vw"
              className="me-man"
            />
          </div>
          <div className="me-text">
            <span aria-hidden className="block h-0.5 w-24 bg-clay" />
            <h1 className="mt-7 font-display text-[13vw] leading-none lg:text-[min(6vw,5.6rem)]">{site.owner}</h1>
            <p className="mt-3 text-lg text-mist">{aboutPage.role}</p>
            <div className="mt-8 max-w-[33rem] space-y-4 leading-relaxed text-white/90">
              {aboutPage.text.map((line) => <p key={line}>{line}</p>)}
            </div>
            <Image src="/placeholders/signature.svg" alt={`Signature of ${site.owner}`} width={2955} height={1110} unoptimized className="me-sign" />
            <SocialIcons className="-ml-3 mt-6 text-clay" />
          </div>
        </div>
        <PlaceholderTag className="relative z-[1] mt-4 block px-5 text-center lg:px-0" />
      </section>
      <section className="bg-paper px-5 py-16 text-ink lg:px-16 lg:py-24">
        <p className="max-w-[60rem] font-display text-[9vw] leading-[1.12] lg:text-[min(4.6vw,4.2rem)]">{aboutPage.closing}</p>
        <div className="mt-12 grid gap-9 lg:mt-20 lg:grid-cols-3 lg:gap-14">
          {aboutPage.points.map((point) => (
            <div key={point.title}>
              <h2 className="text-xl font-bold">{point.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{point.text}</p>
            </div>
          ))}
        </div>
        <a href={site.whatsapp} {...newTab} className="button button-ink mt-12">Ask me on WhatsApp</a>
      </section>
    </>
  );
}
