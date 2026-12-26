"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoM } from "@/components/site/LogoM";
import { brands, kinds, mainNav, newTab } from "@/config/brands";
import { site } from "@/config/site";


export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // Each business dresses the header in its own colours
  const brand = brands.find((item) => pathname.startsWith(item.href));
  const onFront = pathname === brand?.href || !brand;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      data-theme={brand?.id ?? "main"}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${open ? "text-ink" : scrolled || !onFront ? "bg-(--bg) text-(--fg)" : "bg-transparent text-(--top)"}`}
    >
      <div className={`relative z-10 flex items-center justify-between px-5 py-3 transition-[padding] duration-300 ${scrolled || pathname !== "/" ? "lg:px-16" : "lg:px-20 lg:pt-10"}`}>
        <Link href={brand?.href ?? "/"} onClick={close} className="flex min-h-11 items-center gap-3 font-display text-lg uppercase leading-none tracking-[0.02em] lg:text-xl">
          {(!brand || brand.id === "land") && <LogoM className="h-6 w-auto lg:h-7" />}
          {brand?.short ?? "Ask Middleman"}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "page" : undefined}
              className="flex min-h-11 items-center font-medium decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="phone-menu"
          className={`flex min-h-11 items-center gap-3 px-4 text-[15px] font-semibold lg:hidden ${open ? "bg-ink text-white" : "menu-button"}`}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="menu-mark" data-open={open}><i /><i /></span>
        </button>
      </div>
      {open && (
        <nav id="phone-menu" aria-label="Main" className="phone-menu lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {kinds.map((kind) => (
              <li key={kind.id}>
                <Link href={kind.href} onClick={close} className="relative block h-[17svh] min-h-28 overflow-hidden text-white">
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
                <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className="block py-1.5 font-display text-[13.5vw] uppercase leading-none aria-[current=page]:text-[#b4471a]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-4">
            <a href={site.whatsapp} {...newTab} className="button button-clay">Ask on WhatsApp</a>
            <a href={`tel:+${site.phoneInternational}`} className="text-link font-semibold">{site.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
