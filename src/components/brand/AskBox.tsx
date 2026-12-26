"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { whatsappMessage } from "@/config/brands";
import { site } from "@/config/site";
import { money, type Deal, type Rate } from "@/data/listings";

type Props = { title: string; city: string; deals: Deal[]; price: string; rates?: Rate[]; car?: boolean; sold: boolean };

const names: Record<Deal, string> = { sale: "Buy", rent: "Rent", stay: "Short stay" };
const field = "mt-1.5 block min-h-12 w-full border border-(--rule-strong) bg-transparent px-3 text-base font-normal";
const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
const day = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function AskBox({ title, city, deals, price, rates = [], car = false, sold }: Props) {
  const [deal, setDeal] = useState<Deal>(deals[0]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [guests, setGuests] = useState("2");
  const [note, setNote] = useState("");

  const stay = deal === "stay";
  const twoDates = stay || (deal === "rent" && car);
  const unit = stay ? "night" : "day";
  const count = twoDates && from && to ? daysBetween(from, to) : 0;
  const shown = rates.filter((rate) => (deal === "sale" ? false : deal === "rent" && !car ? rate.per === "year" : rate.per !== "year"));
  const single = shown.find((rate) => rate.per === unit)?.price ?? 0;

  function ask(event: React.FormEvent) {
    event.preventDefault();
    if (twoDates && (!from || !to)) return setNote(stay ? "Choose the day you arrive and the day you leave." : "Choose the day you pick it up and the day you bring it back.");
    if (twoDates && count < 1) return setNote("The second day must be after the first.");
    setNote("");
    const lines = [`Hello, I'm interested in "${title}" in ${city}.`];
    if (deals.length > 1 || deal === "rent") lines.push(deal === "sale" ? "I want to buy it." : deal === "rent" ? "I want to rent it." : "I want a short stay.");
    if (twoDates) lines.push(`${day(from)} to ${day(to)}, ${count} ${unit}${count === 1 ? "" : "s"}${stay ? `, ${guests} ${guests === "1" ? "guest" : "guests"}` : ""}. Is it free?`);
    else if (from) lines.push(`Can I come and see it on ${day(from)}?`);
    else lines.push("Is it still available?");
    lines.push(window.location.href);
    window.open(whatsappMessage(lines.join("\n")), "_blank", "noopener");
  }

  async function share() {
    const link = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url: link });
      else {
        await navigator.clipboard.writeText(link);
        setNote("Link copied.");
      }
    } catch {
      // The visitor closed the share window
    }
  }

  const choose = (next: Deal) => {
    setDeal(next);
    setFrom("");
    setTo("");
    setNote("");
  };

  return (
    <form onSubmit={ask} noValidate className="mt-5 grid gap-4">
      {deals.length > 1 && (
        <div className="deal-tabs" role="group" aria-label="How do you want it?">
          {deals.map((item) => <button key={item} type="button" aria-pressed={item === deal} onClick={() => choose(item)}>{names[item]}</button>)}
        </div>
      )}
      {deal === "sale" ? (
        <p className="text-3xl font-bold tabular-nums">{price}</p>
      ) : (
        <ul>
          {shown.map((rate, index) => (
            <li key={rate.per} className={index === 0 ? "text-3xl font-bold tabular-nums" : "mt-1 tabular-nums text-(--soft)"}>{money(rate.price)} <span className="text-base font-normal">a {rate.per}</span></li>
          ))}
        </ul>
      )}
      {sold && <p className="font-semibold">This one is sold. Ask for something like it.</p>}
      {twoDates ? (
        <div className="grid grid-cols-2 gap-3">
          <label className="font-semibold">{stay ? "Arrive" : "Pick up"}<input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className={field} /></label>
          <label className="font-semibold">{stay ? "Leave" : "Bring back"}<input type="date" min={from || undefined} value={to} onChange={(event) => setTo(event.target.value)} className={field} /></label>
          {stay && (
            <label className="col-span-2 font-semibold">Guests
              <select value={guests} onChange={(event) => setGuests(event.target.value)} className={`${field} [&>option]:text-black`}>{["1", "2", "3", "4", "5", "6"].map((value) => <option key={value}>{value}</option>)}</select>
            </label>
          )}
          {count > 0 && single > 0 && <p className="col-span-2">{count} {unit}{count === 1 ? "" : "s"}, about <strong>{money(count * single)}</strong></p>}
        </div>
      ) : (
        <label className="font-semibold">Day to come and see it (optional)<input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className={field} /></label>
      )}
      <p aria-live="polite" className="-mb-2 min-h-0 text-[15px] font-semibold empty:hidden">{note}</p>
      <button type="submit" className="button button-theme min-h-13 justify-center">{twoDates ? "Ask if it is free" : from ? "Book an inspection" : "Ask on WhatsApp"}</button>
      <div className="flex items-center justify-between">
        <a href={`tel:+${site.phoneInternational}`} className="text-link">Call {site.phone}</a>
        <button type="button" onClick={share} className="flex min-h-11 items-center gap-2 underline underline-offset-4"><Share2 aria-hidden className="size-4" /> Share</button>
      </div>
    </form>
  );
}
