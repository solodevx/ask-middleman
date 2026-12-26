import Image from "next/image";
import Link from "next/link";
import { SocialIcons } from "@/components/site/SocialIcons";
import { Title } from "@/components/site/Title";
import { site } from "@/config/site";
import { about } from "@/data/home";

export function AboutIntro() {
  return (
    <section className="relative overflow-hidden bg-ash py-12 lg:py-16">
      <div className="lg:grid lg:grid-cols-[38vw_1fr] lg:items-center">
        <div className="relative mr-[18%] lg:mr-0">
          <div className="absolute inset-x-0 bottom-0 top-[14%] bg-clay" />
          <Image
            src="/placeholders/man-about.webp"
            alt={site.showPlaceholderTags ? "Placeholder portrait of a man holding his tie" : `Portrait of ${site.owner}`}
            width={812}
            height={1235}
            sizes="(min-width: 1024px) 38vw, 82vw"
            className="relative mx-auto h-auto w-[86%] lg:max-h-[640px] lg:w-auto"
          />
        </div>
        <div className="relative z-10 px-5 lg:pl-0 lg:pr-16">
          <Title lines={["About me"]} className="mt-8 text-[9.5vw] lg:mt-0 lg:pl-[4vw] lg:text-[min(3.8vw,3.6rem)]" />
          <div className="mt-6 grid gap-5 leading-relaxed text-white/85 lg:grid-cols-2 lg:gap-12 lg:pl-[4vw]">
            <p>{about.first}</p>
            <div>
              <p>{about.second}</p>
              <Link href="/about" className="text-link mt-4 text-white">Read my story</Link>
            </div>
          </div>
          <SocialIcons className="-ml-3 mt-5 text-clay lg:pl-[4vw]" />
        </div>
      </div>
    </section>
  );
}
