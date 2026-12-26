import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskBox } from "@/components/brand/AskBox";
import { CarRow } from "@/components/brand/CarRow";
import { CarStage } from "@/components/brand/CarStage";
import { Card } from "@/components/brand/Card";
import { Gallery } from "@/components/brand/Gallery";
import { brandById, type BrandId } from "@/config/brands";
import { allSamples, findListing, listingsOf, priceOf, typeName } from "@/data/listings";

export type SlugProps = { params: Promise<{ slug: string }> };

export const slugsOf = (brand: BrandId) => listingsOf(brand).map(({ slug }) => ({ slug }));

export async function listingMetadata(brand: BrandId, { params }: SlugProps): Promise<Metadata> {
  const item = findListing(brand, (await params).slug);
  if (!item) return {};
  return { title: `${item.title}, ${item.city}`, description: item.about, openGraph: { images: [item.images[0]] } };
}

export async function ListingPage({ brand, params }: { brand: BrandId } & SlugProps) {
  const item = findListing(brand, (await params).slug);
  if (!item) notFound();

  const more = listingsOf(brand)
    .filter((other) => other.slug !== item.slug && !other.sold)
    .sort((a, b) => Number(b.type === item.type) - Number(a.type === item.type))
    .slice(0, 6);
  const back = <Link href={brandById[brand].href} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"><ArrowLeft aria-hidden className="size-4" /> Back to {brandById[brand].short}</Link>;
  const others = listingsOf("cars").filter((other) => other.slug !== item.slug).sort((a, b) => Number(b.type === item.type) - Number(a.type === item.type));

  return (
    <article className="px-5 pb-20 pt-24 lg:px-16 lg:pb-28 lg:pt-28">
      {back}
      {item.car && <div className="mt-3"><CarStage cars={[item, ...others.slice(0, 3)]} links /></div>}
      <div className={`grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_25rem] ${item.car ? "mt-10 lg:mt-14" : "mt-3"}`}>
        {!item.car && <Gallery images={item.images} title={item.title} />}
        <div className={item.car ? "order-2 lg:order-none" : "lg:col-start-1"}>
          <h2 className="font-display text-3xl">Description</h2>
          <p className="mt-4 max-w-[42rem] text-lg leading-relaxed">{item.about}</p>
          <dl className="mt-10 border-t border-(--rule)">
            {item.facts.map(([name, value]) => (
              <div key={name} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-(--rule) py-3.5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-(--soft)">{name}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {item.extras.map((extra) => <li key={extra} className="flex items-center gap-2"><Check aria-hidden className="size-5 text-(--accent)" />{extra}</li>)}
          </ul>
          {item.type === "estate" && <Link href="/exclusive-middleman#layout" className="button button-theme mt-9">Choose your plot on the layout</Link>}
        </div>
        <aside className={item.car ? "" : "row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1"}>
          <div className="lg:sticky lg:top-24">
            <p className="text-(--soft)">{typeName(item)} in {item.city}{allSamples && ". Sample listing"}</p>
            <h1 className={item.car ? "sr-only" : "mt-2 font-display text-4xl leading-tight lg:text-[2.7rem]"}>{item.title}</h1>
            <p className="mt-1 text-(--soft)">{item.area}, {item.city}</p>
            <AskBox title={item.title} city={item.city} deals={item.deals} price={priceOf(item)} rates={item.rates} car={Boolean(item.car)} sold={Boolean(item.sold)} />
          </div>
        </aside>
      </div>
      <h2 className="mt-20 font-display text-4xl lg:mt-28">You may also like</h2>
      {brand === "cars" ? (
        <div className="mt-8"><CarRow cars={others.slice(3, 7)} /></div>
      ) : (
        <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {more.map((other) => <li key={other.slug}><Card item={other} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" /></li>)}
      </ul>
      )}
    </article>
  );
}
