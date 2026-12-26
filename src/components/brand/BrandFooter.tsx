import Image from "next/image";
import Link from "next/link";
import { LogoM } from "@/components/site/LogoM";
import { brandById, brands, newTab, whatsappMessage, type BrandId } from "@/config/brands";
import { site } from "@/config/site";

const line: Record<BrandId, string> = {
  land: "Come and stand on it before you pay.",
  stay: "Welcome home.",
  cars: "Bring your mechanic.",
};
const social: Record<BrandId, { label: string; href: string }[]> = {
  land: [
    { label: "Instagram", href: "https://www.instagram.com/exclusivemiddleman.ng" },
    { label: "TikTok", href: "https://www.tiktok.com/@theexclusivemiddleman.ng" },
  ],
  stay: [{ label: "Instagram", href: "https://www.instagram.com/dorvanesuites.ng" }],
  cars: [],
};
const link = "inline-flex min-h-10 items-center underline-offset-4 hover:underline";

export function BrandFooter({ brand }: { brand: BrandId }) {
  const others = brands.filter((item) => item.id !== brand);
  if (brand === "cars") {
    return (
      <footer className="px-5 pb-8 lg:px-16">
        <div className="grid gap-8 border-t border-(--rule) pt-8 sm:grid-cols-3">
          <p className="text-2xl font-extrabold tracking-tight">Pointier Autos</p>
          <ul>
            <li><Link href="/" className={link}>Ask Middleman</Link></li>
            {others.map((item) => <li key={item.id}><Link href={item.href} className={link}>{item.name}</Link></li>)}
          </ul>
          <ul>
            <li><a href={`tel:+${site.phoneInternational}`} className={link}>{site.phone}</a></li>
            <li><Link href="/contact" className={link}>Contact</Link></li>
          </ul>
        </div>
        <p className="mt-8 text-sm text-(--soft)">{site.company}, {site.companyNumber}</p>
      </footer>
    );
  }
  return (
    <footer className="brand-footer" data-brand={brand}>
      <div className="px-5 pt-16 lg:px-16 lg:pt-24">
        {brand === "land" && <LogoM className="mb-10 h-20 w-auto lg:h-24" />}
        {brand === "stay" && <Image src="/brand/dorvane-suites.webp" alt="D'Orvane Suites" width={552} height={312} className="mx-auto mb-10 h-36 w-auto lg:h-44" />}
        <div className={brand === "stay" ? "text-center" : ""}>
          <p className="font-display text-[11vw] leading-none lg:text-[min(6vw,5.6rem)]">{line[brand]}</p>
          <a href={whatsappMessage(brandById[brand].ask)} {...newTab} className="button mt-8">Ask on WhatsApp</a>
        </div>
        <div className={`mt-14 flex flex-wrap gap-x-10 gap-y-1 border-t border-white/25 pt-5 ${brand === "stay" ? "justify-center" : ""}`}>
          <Link href="/" className={link}>Ask Middleman</Link>
          {others.map((item) => <Link key={item.id} href={item.href} className={link}>{item.name}</Link>)}
          <Link href="/contact" className={link}>Contact</Link>
          <a href={`tel:+${site.phoneInternational}`} className={link}>{site.phone}</a>
          {social[brand].map((item) => <a key={item.label} href={item.href} {...newTab} className={link}>{item.label}</a>)}
        </div>
        <p className={`pb-8 pt-5 text-sm opacity-80 ${brand === "stay" ? "text-center" : ""}`}>{site.company}, {site.companyNumber}</p>
      </div>
    </footer>
  );
}
