import Link from "next/link";
import { FooterHouse } from "@/components/site/FooterHouse";
import { brands, mainNav, newTab } from "@/config/brands";
import { site, socials } from "@/config/site";

const link = "inline-flex min-h-10 items-center text-white/80 hover:text-white hover:underline underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="footer relative overflow-hidden">
      <div className="footer-scene">
        <p className="footer-name" aria-hidden>Middleman</p>
        <FooterHouse />
      </div>
      <div className="relative bg-coal px-5 pb-6 pt-10 lg:px-16 lg:pt-14">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.1fr_1.1fr_1.1fr]">
          <div>
            <p className="max-w-[22rem] font-display text-3xl leading-tight">Tell me what you&apos;re looking for.</p>
            <a href={site.whatsapp} {...newTab} className="button button-clay mt-6">Ask on WhatsApp</a>
          </div>
          <nav aria-label="Footer">
            <ul className="">
              {mainNav.map((item) => (
                <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>
          <ul>
            {brands.map((brand) => (
              <li key={brand.href}><Link href={brand.href} className={link}>{brand.name}</Link></li>
            ))}
            {socials.map((social) => (
              <li key={social.label}><a href={social.href} {...newTab} className={link}>{social.label}</a></li>
            ))}
          </ul>
          <ul>
            <li><a href={`tel:+${site.phoneInternational}`} className={link}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a></li>
            <li className="flex min-h-10 items-center text-white/80">{site.cities.join(", ")}</li>
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-1 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>{site.company}, {site.companyNumber}</p>
          <p className="flex gap-6">
            <Link href="/privacy" className={link}>Privacy</Link>
            <Link href="/terms" className={link}>Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
