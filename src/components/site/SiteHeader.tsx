"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BackToMain } from "@/components/site/BackToMain";
import { LogoM } from "@/components/site/LogoM";
import { PhoneMenu } from "@/components/site/PhoneMenu";
import { brands, mainNav } from "@/config/brands";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // Each business dresses the header in its own colours
  const brand = brands.find((item) => pathname.startsWith(item.href));
  const menu = brand?.menu ?? mainNav;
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
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${open ? "text-(--open)" : scrolled || !onFront ? "bg-(--bg) text-(--fg)" : "bg-transparent text-(--top)"}`}
    >
      <div className={`relative z-10 flex items-center justify-between px-5 py-3 transition-[padding] duration-300 ${scrolled || pathname !== "/" ? "lg:px-16" : "lg:px-20 lg:pt-10"}`}>
        <Link href={brand?.href ?? "/"} onClick={close} className="flex min-h-11 items-center gap-3 font-display text-lg uppercase leading-none tracking-[0.02em] lg:text-xl">
          {(!brand || brand.id === "land") && <LogoM className="h-6 w-auto lg:h-7" />}
          {brand?.short ?? "Ask Middleman"}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex min-h-11 items-center font-medium decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {item.label}
            </Link>
          ))}
          {brand && <BackToMain />}
        </nav>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="phone-menu"
          className="menu-button flex min-h-11 items-center gap-3 px-4 text-[15px] font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden className="menu-mark" data-open={open}><i /><i /></span>
        </button>
      </div>
      {open && <PhoneMenu brand={brand} pathname={pathname} onClose={close} />}
    </header>
  );
}
