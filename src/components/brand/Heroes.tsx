import Image from "next/image";
import { listingsOf, money } from "@/data/listings";

// Add more here and they join the draw
const landPictures = [
  { name: "valley", src: "/placeholders/land-valley-front.webp", alt: "Open land and farmland below red hills", width: 1371, height: 465 },
  { name: "village", src: "/placeholders/land-village-front.webp", alt: "A road running through palm forest to a Nigerian village", width: 1371, height: 642 },
];
const anyPicture = () => landPictures[Math.floor(Math.random() * landPictures.length)];

export function LandHero() {
  const picture = anyPicture();
  return (
    <section className="land-hero" data-picture={picture.name}>
      <div className="cloud cloud-1" aria-hidden />
      <div className="cloud cloud-2" aria-hidden />
      <div className="cloud cloud-3" aria-hidden />
      <h1 className="big-word">
        <span className="big-word-top">The Exclusive Middleman</span>
        <span className="block big-word-land">Land</span>
      </h1>
      <Image src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} priority sizes="100vw" className="hero-front" />
      <div className="cloud cloud-4" aria-hidden />
    </section>
  );
}

export function StayHero() {
  const nightly = listingsOf("stay").filter((item) => item.per === "per night" && item.price !== null).map((item) => item.price!);
  return (
    <section className="stay-hero">
      <h1 className="big-word">
        <span className="block">D&apos;Orvane</span>
        <span className="sr-only"> Suites and houses</span>
      </h1>
      <Image src="/placeholders/villa-wide-front.webp" alt="A long modern house with a lit front and a pool" width={1371} height={605} priority sizes="100vw" className="hero-front" />
      <div className="stay-note">
        <div className="relative w-32 shrink-0 self-stretch sm:w-44"><Image src="/placeholders/suite-light.webp" alt="" fill sizes="176px" className="object-cover" /></div>
        <p className="p-4 sm:p-5"><span className="block">Suites from</span><span className="mt-1 block text-2xl font-bold">{money(Math.min(...nightly))}</span><span className="mt-1 block text-[15px]">a night, sample price</span></p>
      </div>
    </section>
  );
}
