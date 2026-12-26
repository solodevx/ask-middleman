"use client";

import { Mail, Phone } from "lucide-react";
import { useState } from "react";
import { SocialIcons } from "@/components/site/SocialIcons";
import { brandById, whatsappMessage, type BrandId } from "@/config/brands";
import { site } from "@/config/site";
import { contact } from "@/data/brand-pages";

const field = "contact-field mt-2 min-h-12 w-full px-4 text-base font-normal outline-none";

export function BrandContact({ brand }: { brand: BrandId }) {
  const [error, setError] = useState("");
  const info = contact[brand];
  const { ask, socials } = brandById[brand];

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (name: string) => String(form.get(name) ?? "").trim();
    if (!read("name")) return setError("Please add your name.");
    setError("");
    const want = read("want");
    const lines = [ask, `My name is ${read("name")}.`, `I want ${want.charAt(0).toLowerCase()}${want.slice(1)} in ${read("place")}.`];
    if (read("budget")) lines.push(`My budget is ${read("budget")}.`);
    if (read("message")) lines.push(read("message"));
    window.open(whatsappMessage(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <section id="contact" className="contact" data-brand={brand}>
      <div className="contact-box">
        <div>
          <h2 className="font-display text-4xl leading-tight lg:text-5xl">{info.title}</h2>
          <p className="mt-4 max-w-[26rem] text-lg leading-relaxed text-(--soft)">{info.text}</p>
          <ul className="mt-7">
            <li><a href={`tel:+${site.phoneInternational}`} className="contact-way"><Phone aria-hidden className="size-5" />{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="contact-way break-all"><Mail aria-hidden className="size-5 shrink-0" />{site.email}</a></li>
          </ul>
          <SocialIcons round list={socials} whatsapp={whatsappMessage(ask)} className="mt-5" />
        </div>
        <form onSubmit={send} noValidate className="grid gap-5 sm:grid-cols-2">
          <label className="font-semibold">Your name<input name="name" autoComplete="name" className={field} /></label>
          <label className="font-semibold">Budget (optional)<input name="budget" className={field} /></label>
          <label className="font-semibold">I want<select name="want" className={field}>{info.wants.map((want) => <option key={want}>{want}</option>)}</select></label>
          <label className="font-semibold">Location<select name="place" className={field}>{site.cities.map((city) => <option key={city}>{city}</option>)}</select></label>
          <label className="font-semibold sm:col-span-2">Anything else? (optional)<textarea name="message" rows={3} className={`${field} py-3`} /></label>
          <div className="sm:col-span-2">
            <p aria-live="polite" className="mb-2 font-semibold empty:hidden">{error}</p>
            <button type="submit" className="button button-theme min-h-13">{info.button}</button>
          </div>
        </form>
      </div>
    </section>
  );
}
