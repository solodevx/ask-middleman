import { ArrowRight, BedDouble, CarFront, Handshake, House, LandPlot, MapPinned, MessageCircle, Phone, User, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BackToMain } from "@/components/site/BackToMain";
import { SocialIcons } from "@/components/site/SocialIcons";
import { kinds, mainNav, newTab, whatsappMessage, type Brand } from "@/config/brands";
import { site } from "@/config/site";

const icons: Record<string, LucideIcon> = {
  Home: House, Plots: LandPlot, Estates: MapPinned, Stays: BedDouble, Cars: CarFront, Services: Handshake, About: User, Contact: MessageCircle,
};
const tel = `tel:+${site.phoneInternational}`;

type Props = { brand?: Brand; pathname: string; onClose: () => void };

// Every business has its own phone menu, so each one feels like its own website
export function PhoneMenu({ brand, pathname, onClose }: Props) {
  if (!brand) return <MainMenu pathname={pathname} onClose={onClose} />;
  const Menu = { land: LandMenu, stay: StayMenu, cars: CarMenu }[brand.id];
  return <Menu brand={brand} pathname={pathname} onClose={onClose} />;
}

type BrandProps = Props & { brand: Brand };
const current = (href: string, pathname: string) => (pathname === href ? "page" : undefined);

// The menu is drawn like an estate layout, one plot for each page
function LandMenu({ brand, pathname, onClose }: BrandProps) {
  return (
    <nav id="phone-menu" aria-label="Main" className="phone-menu land-menu lg:hidden">
      <ul className="land-menu-plots">
        {brand.menu.map((item) => {
          const Icon = icons[item.label];
          return (
            <li key={item.href}>
              <Link href={item.href} onClick={onClose} aria-current={current(item.href, pathname)}>
                <Icon aria-hidden strokeWidth={1.4} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <Image src="/placeholders/land-valley-front.webp" alt="" width={1600} height={900} sizes="200vw" className="land-menu-ground" />
      <div className="land-menu-foot">
        <SocialIcons list={brand.socials} whatsapp={whatsappMessage(brand.ask)} />
        <BackToMain />
      </div>
    </nav>
  );
}

// Opens from the middle like a pair of doors
function StayMenu({ brand, pathname, onClose }: BrandProps) {
  return (
    <nav id="phone-menu" aria-label="Main" className="phone-menu stay-menu lg:hidden">
      <div className="stay-menu-window">
        <Image src="/placeholders/room-green.webp" alt="" fill sizes="60vw" className="object-cover" />
      </div>
      <ul className="stay-menu-list">
        {brand.menu.map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={onClose} aria-current={current(item.href, pathname)}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <SocialIcons list={brand.socials} whatsapp={whatsappMessage(brand.ask)} round className="justify-center gap-3" />
      <BackToMain />
    </nav>
  );
}

// A white sheet that comes up from the bottom, with the car parked on it
function CarMenu({ brand, pathname, onClose }: BrandProps) {
  return (
    <div className="car-menu lg:hidden">
      <button type="button" tabIndex={-1} aria-hidden onClick={onClose} className="car-menu-shade" />
      <nav id="phone-menu" aria-label="Main" className="car-menu-sheet">
        <Image src="/placeholders/cut-hero-side.webp" alt="" width={1400} height={500} sizes="90vw" className="car-menu-car" />
        <ul>
          {brand.menu.map((item) => {
            const Icon = icons[item.label];
            return (
              <li key={item.href}>
                <Link href={item.href} onClick={onClose} aria-current={current(item.href, pathname)}>
                  <Icon aria-hidden className="size-5" />
                  {item.label}
                  <ArrowRight aria-hidden className="ml-auto size-5" />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="grid grid-cols-2 gap-2">
          <a href={whatsappMessage(brand.ask)} {...newTab} className="car-menu-call bg-(--accent)"><MessageCircle aria-hidden className="size-5" />WhatsApp</a>
          <a href={tel} className="car-menu-call bg-[#111]"><Phone aria-hidden className="size-5" />Call</a>
        </div>
        <BackToMain />
      </nav>
    </div>
  );
}

function MainMenu({ pathname, onClose }: Props) {
  return (
    <nav id="phone-menu" aria-label="Main" className="phone-menu lg:hidden">
      <ul className="grid grid-cols-2 gap-2">
        {kinds.map((kind) => (
          <li key={kind.id}>
            <Link href={kind.href} onClick={onClose} className="relative block h-[17svh] min-h-28 overflow-hidden text-white">
              <Image src={kind.image} alt="" fill sizes="50vw" className="object-cover" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <span className="absolute bottom-3 left-3 font-display text-2xl leading-none">{kind.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="my-auto py-5">
        {[mainNav[0], ...mainNav.slice(3)].map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={onClose} aria-current={current(item.href, pathname)} className="block py-1.5 font-display text-[12vw] uppercase leading-none aria-[current=page]:text-[#b4471a]">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-4">
        <a href={site.whatsapp} {...newTab} className="button button-clay">Ask on WhatsApp</a>
        <a href={tel} className="text-link font-semibold">{site.phone}</a>
      </div>
    </nav>
  );
}
