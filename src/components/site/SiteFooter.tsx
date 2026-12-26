import { BedDouble, Car, Mail, MapPin, Phone, Trees } from "lucide-react";
import Link from "next/link";
import { Places } from "@/components/brand/HouseFooter";
import { LogoM } from "@/components/site/LogoM";
import { SocialIcons } from "@/components/site/SocialIcons";
import { brands, mainNav, newTab } from "@/config/brands";
import { site } from "@/config/site";

const row = "flex min-h-11 w-fit items-center gap-4 text-white/90 hover:text-white hover:underline underline-offset-4";
const symbols = { land: Trees, stay: BedDouble, cars: Car };

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <LogoM className="site-footer-mark" />
      <div className="site-footer-grid">
        <div>
          <p className="max-w-[18rem] font-display text-4xl leading-[1.12]">Let&apos;s find the right place.</p>
          <a href={site.whatsapp} {...newTab} className="button button-clay mt-7">Ask on WhatsApp</a>
        </div>
        <div>
          <a href={`mailto:${site.email}`} className={`${row} break-all`}><Mail aria-hidden className="size-5 shrink-0 text-clay" />{site.email}</a>
          <a href={`tel:+${site.phoneInternational}`} className={row}><Phone aria-hidden className="size-5 shrink-0 text-clay" />{site.phone}</a>
          <p className="flex min-h-11 items-center gap-4 text-white/90"><MapPin aria-hidden className="size-5 shrink-0 text-clay" /><Places /></p>
          <SocialIcons round className="mt-5 text-clay" />
        </div>
        <div>
          <p className="flex items-center gap-4"><LogoM className="h-11 w-auto text-clay" /><span className="font-display text-2xl uppercase leading-none">Ask Middleman</span></p>
          <ul className="mt-6 flex gap-3">
            {brands.map((brand) => {
              const Symbol = symbols[brand.id];
              return (
                <li key={brand.id}>
                  <Link href={brand.href} className="site-footer-brand"><Symbol aria-hidden className="size-7" strokeWidth={1.4} /><span>{brand.name}</span></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="relative flex flex-col gap-x-8 gap-y-2 border-t border-white/15 px-5 py-5 text-sm text-mist sm:flex-row sm:items-center sm:justify-between lg:px-16">
        <p>{site.company}, {site.companyNumber}</p>
        <ul className="flex flex-wrap gap-x-6">
          {[...mainNav, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }].map((item) => <li key={item.href}><Link href={item.href} className="inline-flex min-h-10 items-center hover:text-white hover:underline">{item.label}</Link></li>)}
        </ul>
      </div>
    </footer>
  );
}
