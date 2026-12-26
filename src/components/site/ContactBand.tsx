"use client";

import Image from "next/image";
import { useState } from "react";
import { Title } from "@/components/site/Title";
import { kinds, whatsappMessage } from "@/config/brands";
import { site } from "@/config/site";

const field = "mt-2 min-h-12 w-full border border-[#767676] bg-coal px-4 text-base font-normal text-white outline-none placeholder:text-white/55 focus:border-white";

export function ContactBand() {
  const [error, setError] = useState("");

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (name: string) => String(form.get(name) ?? "").trim();
    if (!read("name")) return setError("Please add your name.");
    setError("");
    const lines = [`Hello Darlington, my name is ${read("name")}.`, `I'm looking for ${read("kind")} in ${read("city")}.`];
    if (read("budget")) lines.push(`My budget is ${read("budget")}.`);
    if (read("message")) lines.push(read("message"));
    window.open(whatsappMessage(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <section id="contact" className="scroll-mt-16 overflow-hidden bg-coal lg:grid lg:grid-cols-[40vw_1fr]">
      <div className="relative aspect-[5/4] lg:aspect-auto">
        <Image src="/placeholders/keys.webp" alt="A hand holding house keys at an open door" fill sizes="(min-width: 1024px) 85vw, 100vw" className="object-cover object-[45%_50%]" />
      </div>
      <div className="relative z-10 px-5 pb-12 lg:py-16 lg:pl-14 lg:pr-16">
        <Title lines={["Talk to me"]} className="-mt-[8vw] text-[14vw] lg:-ml-[9vw] lg:mt-0 lg:text-[min(7.4vw,7rem)]" />
        <form onSubmit={send} noValidate className="mt-8 grid max-w-[42rem] gap-5 sm:grid-cols-2">
          <label className="font-semibold">Your name<input name="name" autoComplete="name" className={field} /></label>
          <label className="font-semibold">Budget (optional)<input name="budget" placeholder="For example ₦5,000,000" className={field} /></label>
          <label className="font-semibold">Looking for
            <select name="kind" className={field}>{kinds.map((kind) => <option key={kind.id} value={kind.one}>{kind.label}</option>)}</select>
          </label>
          <label className="font-semibold">City
            <select name="city" className={field}>{site.cities.map((city) => <option key={city}>{city}</option>)}</select>
          </label>
          <label className="font-semibold sm:col-span-2">Anything else? (optional)<textarea name="message" rows={3} className={`${field} py-3`} /></label>
          <div className="sm:col-span-2">
            <p aria-live="polite" className="text-[#ffb596]">{error}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" className="button button-clay">Send on WhatsApp</button>
              <a href={`tel:+${site.phoneInternational}`} className="text-link">Call {site.phone}</a>
            </div>
            <p className="mt-3 text-[15px] text-white/75">This opens WhatsApp with your message written. You press send.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
