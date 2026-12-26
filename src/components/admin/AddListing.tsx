"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { listingTypes, type Listing, type ListingType } from "@/data/admin-sample";

const units: Record<ListingType, string[]> = {
  land: ["per plot", "per acre", "total"],
  house: ["total"],
  estate: ["per plot"],
  suite: ["per night"],
  car: ["total"],
};

const details: Record<ListingType, { label: string; hint: string }[]> = {
  land: [{ label: "Plot size", hint: "100ft x 100ft" }, { label: "Title document", hint: "C of O" }],
  house: [{ label: "Bedrooms", hint: "5" }, { label: "Title document", hint: "Governor's Consent" }],
  estate: [{ label: "Total size", hint: "20 acres" }, { label: "Plots left", hint: "40" }],
  suite: [{ label: "Sleeps", hint: "4" }, { label: "Minimum nights", hint: "2" }],
  car: [{ label: "Year, make and model", hint: "2020 Toyota Camry" }, { label: "Mileage", hint: "45,000 km" }],
};

const field = "min-h-11 w-full border border-line bg-coal px-3 text-base outline-none placeholder:text-white/50 focus:border-white";

type Props = {
  startType: ListingType;
  onClose: () => void;
  onAdd: (item: Omit<Listing, "id">) => void;
};

export function AddListing({ startType, onClose, onAdd }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState<ListingType>(startType);
  const [showPrice, setShowPrice] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title")).trim();
    const amount = Number(String(form.get("price") ?? "").replace(/[^\d]/g, ""));
    if (!title) return setError("Give the listing a title.");
    if (showPrice && !amount) return setError("Enter a price, or turn off Show the price.");
    const unit = String(form.get("unit") ?? "total");
    onAdd({
      type,
      title,
      place: String(form.get("place")),
      price: showPrice ? amount : null,
      per: unit === "total" ? "" : unit,
      status: form.get("live") ? "Live" : "Hidden",
      home: form.get("home") === "on",
    });
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="add-title"
      className="m-0 ml-auto h-svh max-h-none w-full max-w-lg overflow-y-auto bg-ash p-5 text-white backdrop:bg-black/70 sm:p-8"
    >
      <div className="flex items-center justify-between">
        <h2 id="add-title" className="wide text-2xl">Add a listing</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 flex size-11 items-center justify-center"><X aria-hidden /></button>
      </div>
      <form onSubmit={save} noValidate className="mt-6 space-y-6">
        <fieldset>
          <legend className="mb-2 font-semibold">What is it?</legend>
          <div className="flex flex-wrap gap-2">
            {listingTypes.map((item) => (
              <label key={item.id} className="flex min-h-11 cursor-pointer items-center border border-line px-4 capitalize has-checked:bg-white has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-2">
                <input type="radio" name="type" value={item.id} checked={type === item.id} onChange={() => setType(item.id)} className="sr-only" />
                {item.one}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block"><span className="mb-2 block font-semibold">Title</span><input name="title" className={field} placeholder="What buyers will see first" /></label>
        <label className="block">
          <span className="mb-2 block font-semibold">City</span>
          <select name="place" className={field}>{site.cities.map((city) => <option key={city}>{city}</option>)}</select>
        </label>
        <div className="grid gap-4 sm:grid-cols-2" key={type}>
          {details[type].map((item) => (
            <label key={item.label} className="block"><span className="mb-2 block font-semibold">{item.label}</span><input className={field} placeholder={item.hint} /></label>
          ))}
        </div>
        <fieldset className="border-t border-line pt-5">
          <legend className="float-left mb-3 w-full text-lg font-semibold">Price</legend>
          <div className="clear-both divide-y divide-line">
            <Switch name="show" label="Show the price" checked={showPrice} onChange={setShowPrice} />
            <Switch name="negotiable" label="Negotiable" />
            <Switch name="instalments" label="Instalment plan" />
            <Switch name="agency" label="Agency fee" />
            <Switch name="legal" label="Legal fee" />
          </div>
          {showPrice ? (
            <div className="mt-4 grid grid-cols-[1fr_auto] gap-3">
              <label><span className="sr-only">Amount in naira</span><input name="price" inputMode="numeric" className={field} placeholder="Amount in ₦" /></label>
              <label><span className="sr-only">Price is</span><select name="unit" key={type} className={field}>{units[type].map((unit) => <option key={unit}>{unit}</option>)}</select></label>
            </div>
          ) : (
            <p className="mt-3 text-mist">Visitors will see &ldquo;Price on request&rdquo;.</p>
          )}
        </fieldset>
        <div className="divide-y divide-line border-y border-line">
          <Switch name="live" label="Put it on the website now" />
          <Switch name="home" label="Also show it on the Ask Middleman home page" />
        </div>
        <p aria-live="polite" className="text-[#ffb4a6]">{error}</p>
        <button type="submit" className="min-h-12 w-full bg-white font-semibold text-ink hover:bg-stone">Save listing</button>
      </form>
    </dialog>
  );
}

function Switch({ name, label, checked, onChange }: { name: string; label: string; checked?: boolean; onChange?: (value: boolean) => void }) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center justify-between gap-4">
      {label}
      <span className="relative inline-flex">
        <input type="checkbox" role="switch" name={name} checked={checked} onChange={onChange && ((event) => onChange(event.target.checked))} className="peer sr-only" />
        <span aria-hidden className="h-7 w-12 rounded-full bg-[#555] transition-colors peer-checked:bg-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2" />
        <span aria-hidden className="absolute left-1 top-1 size-5 rounded-full bg-white transition-transform peer-checked:translate-x-5 peer-checked:bg-ink" />
      </span>
    </label>
  );
}
