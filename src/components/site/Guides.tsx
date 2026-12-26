import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { guides } from "@/data/home";

export function Guides() {
  return (
    <section className="grid gap-10 bg-paper px-5 py-20 text-ink lg:grid-cols-[1fr_1.6fr] lg:px-16 lg:py-28">
      <h2 className="wide max-w-sm text-4xl leading-tight sm:text-5xl">Read this before you buy</h2>
      <div className="border-t border-ink/25">
        {guides.map((guide) => (
          <Link key={guide.title} href={guide.href} className="group flex items-center justify-between gap-6 border-b border-ink/25 py-7">
            <span>
              <span className="block text-2xl font-bold leading-snug group-hover:underline">{guide.title}</span>
              <span className="mt-2 block text-lg text-ink/75">{guide.text}</span>
            </span>
            <ArrowRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </section>
  );
}
