import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { FooterHouse } from "@/components/site/FooterHouse";
import { SocialIcons } from "@/components/site/SocialIcons";
import { brandById, newTab, whatsappMessage } from "@/config/brands";
import { site } from "@/config/site";

const link = "inline-flex min-h-10 items-center gap-3 text-(--fg)/90 hover:text-(--fg) hover:underline underline-offset-4";

// The house and its lights belong to D'Orvane
export function HouseFooter() {
  const brand = brandById.stay;
  return (
    <footer className="footer footer-stay relative overflow-hidden">
      <div className="footer-scene">
        <p className="footer-name" aria-hidden>D&apos;Orvane</p>
        <FooterHouse />
      </div>
      <div className="relative bg-[#07130f] px-5 pb-6 pt-10 lg:px-16 lg:pt-14">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr]">
          <div>
            <p className="max-w-[22rem] font-display text-3xl leading-tight">Tell us when you are coming.</p>
            <a href={whatsappMessage(brand.ask)} {...newTab} className="button button-gold mt-6">Ask on WhatsApp</a>
          </div>
          <nav aria-label="Footer">
            <ul>{brand.menu.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}</ul>
          </nav>
          <div>
            <ul>
              <li><a href={`tel:+${site.phoneInternational}`} className={link}><Phone aria-hidden className="size-4" />{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className={`${link} break-all`}><Mail aria-hidden className="size-4 shrink-0" />{site.email}</a></li>
              <li className="flex min-h-10 items-center gap-3"><MapPin aria-hidden className="size-4 shrink-0" /><Places /></li>
            </ul>
            <SocialIcons round list={brand.socials} whatsapp={whatsappMessage(brand.ask)} className="mt-4" />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-1 border-t border-(--rule) pt-4 text-sm text-(--soft) sm:flex-row sm:items-center sm:justify-between">
          <p>{site.company}, {site.companyNumber}</p>
          <Link href="/" className={link}>Part of Ask Middleman</Link>
        </div>
      </div>
    </footer>
  );
}

// Places with a small diamond between them
export function Places() {
  return (
    <span className="flex flex-wrap items-center gap-x-2.5">
      {site.cities.map((city, index) => <span key={city} className="flex items-center gap-2.5">{index > 0 && <i aria-hidden className="diamond" />}{city}</span>)}
    </span>
  );
}
