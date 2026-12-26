import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { Finder } from "@/components/site/Finder";
import { PlaceholderTag } from "@/components/site/PlaceholderTag";
import { newTab } from "@/config/brands";
import { site } from "@/config/site";
import { hero } from "@/data/home";

export function Hero() {
  return (
    <section className="hero">
      <div className="smoke" aria-hidden />
      <div className="hero-panel">
        <div className="smoke" aria-hidden />
      </div>
      <Image
        src="/placeholders/man-hero.webp"
        alt={site.showPlaceholderTags ? "Placeholder portrait of a man in a dark suit, fixing his cuff" : `Portrait of ${site.owner}`}
        width={760}
        height={1200}
        priority
        sizes="(min-width: 900px) 62vh, 90vw"
        className="hero-man"
      />
      <div className="hero-shade" aria-hidden />
      <div className="hero-copy">
        <h1>
          <span className="hero-ask">Ask </span>
          <span className="hero-name">Middleman</span>
        </h1>
        <div className="hero-text">
          <p className="leading-relaxed text-white/85">{hero.text}</p>
          <p className="mt-5 flex flex-wrap items-center gap-y-2 text-[15px] [&>span+span]:ml-4 [&>span+span]:border-l [&>span+span]:border-white/35 [&>span+span]:pl-4">
            {site.cities.map((city) => <span key={city}>{city}</span>)}
          </p>
        </div>
        <div className="hero-finder"><Finder /></div>
      </div>
      <a href={site.whatsapp} {...newTab} className="hero-ring group">
        <span className="hero-ring-dot"><MessageCircle aria-hidden className="size-6" /></span>
        <span className="font-semibold leading-snug">Ask me<br />on WhatsApp</span>
      </a>
      <PlaceholderTag className="absolute bottom-1.5 left-1/2 z-[4] hidden -translate-x-1/2 min-[900px]:block" />
    </section>
  );
}
