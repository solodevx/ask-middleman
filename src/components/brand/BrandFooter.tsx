import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { HouseFooter, Places } from "@/components/brand/HouseFooter";
import { LogoM } from "@/components/site/LogoM";
import { SocialIcons } from "@/components/site/SocialIcons";
import { brandById, newTab, whatsappMessage, type BrandId } from "@/config/brands";
import { site } from "@/config/site";
import { carMakes } from "@/data/listings";

const link = "flex min-h-11 w-fit items-center gap-3 underline-offset-4 hover:underline";

// Every business closes its own page in its own way
export function BrandFooter({ brand }: { brand: BrandId }) {
  if (brand === "stay") return <HouseFooter />;
  return brand === "land" ? <LandFooter /> : <CarFooter />;
}

function Reach() {
  return (
    <ul>
      <li><a href={`tel:+${site.phoneInternational}`} className={link}><Phone aria-hidden className="size-4" />{site.phone}</a></li>
      <li><a href={`mailto:${site.email}`} className={`${link} break-all`}><Mail aria-hidden className="size-4 shrink-0" />{site.email}</a></li>
      <li className={link}><MapPin aria-hidden className="size-4 shrink-0" /><Places /></li>
    </ul>
  );
}

function LandFooter() {
  const brand = brandById.land;
  return (
    <footer className="land-footer">
      <div className="grid gap-12 px-5 pb-12 pt-16 lg:grid-cols-[auto_1fr_auto] lg:gap-[7vw] lg:px-16 lg:pt-20">
        <LogoM className="h-32 w-auto text-[#cfe7d2] lg:h-52" />
        <div>
          <p className="font-display text-4xl leading-[1.1] lg:text-5xl">Come and stand on it before you pay.</p>
          <a href={whatsappMessage(brand.ask)} {...newTab} className="button mt-7">Book a visit</a>
          <nav aria-label="Footer" className="mt-8"><ul className="flex flex-wrap gap-x-7">{brand.menu.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}</ul></nav>
        </div>
        <div><Reach /><SocialIcons round list={brand.socials} whatsapp={whatsappMessage(brand.ask)} className="mt-5" /></div>
      </div>
      <div className="flex flex-col gap-1 border-t border-white/20 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-16">
        <p>{site.company}, {site.companyNumber}</p>
        <Link href="/" className={link}>Part of Ask Middleman</Link>
      </div>
    </footer>
  );
}

function CarFooter() {
  const brand = brandById.cars;
  return (
    <footer className="car-footer">
      <div className="grid gap-10 px-5 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr] lg:px-16 lg:pt-20">
        <div>
          <p className="car-title max-w-[20rem]">Know the car you want?</p>
          <a href={whatsappMessage("Hello, I'm looking for a car. My budget is: ")} {...newTab} className="button mt-6 gap-2">Tell us <ArrowUpRight aria-hidden className="size-4" /></a>
        </div>
        <nav aria-label="Footer"><ul>{brand.menu.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}</ul></nav>
        <ul>{carMakes.slice(0, 5).map((make) => <li key={make.name}><Link href={`/pointier-autos?make=${encodeURIComponent(make.name)}#results`} className={link}>{make.name}</Link></li>)}</ul>
        <div><Reach /><SocialIcons round list={brand.socials} whatsapp={whatsappMessage(brand.ask)} className="mt-4" /></div>
      </div>
      <p aria-hidden className="car-word">Pointier</p>
      <div className="relative flex flex-col gap-1 bg-black px-5 py-4 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between lg:px-16">
        <p>{site.company}, {site.companyNumber}</p>
        <Link href="/" className={link}>Part of Ask Middleman</Link>
      </div>
    </footer>
  );
}
