import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Title } from "@/components/site/Title";
import { site } from "@/config/site";

const pages: Record<string, string> = {
  "real-estate": "The Exclusive Middleman",
  suites: "D'Orvane Suites",
  ...(site.showCars ? { autos: "Pointier Autos" } : {}),
  privacy: "Privacy",
  terms: "Terms",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: pages[(await params).page] };
}

export default async function ComingPage({ params }: Props) {
  const title = pages[(await params).page];
  if (!title) notFound();

  return (
    <section className="flex min-h-[80svh] flex-col justify-center bg-ash px-5 pb-20 pt-36 lg:px-16">
      <Title as="h1" lines={[title]} className="text-[11vw] sm:text-7xl" />
      <p className="mt-5 max-w-md text-lg text-mist">
        This page is being built. Until it opens, send Darlington a message and he will help you directly.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={site.whatsapp} className="button">
          Chat on WhatsApp
        </a>
        <Link href="/" className="flex min-h-12 items-center border border-white/50 px-6 font-semibold hover:border-white">
          Back to home
        </Link>
      </div>
    </section>
  );
}
