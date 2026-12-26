"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { comforts, deals, details, type DealId, type Field } from "@/components/admin/fields";
import { PlotBuilder } from "@/components/admin/PlotBuilder";
import { site } from "@/config/site";
import { listingTypes, type Listing, type ListingType } from "@/data/admin-sample";

const field = "min-h-11 w-full border border-line bg-coal px-3 text-base outline-none placeholder:text-white/50 focus:border-white";
const chip = "flex min-h-11 cursor-pointer items-center border border-line px-4 has-checked:bg-white has-checked:font-semibold has-checked:text-ink has-focus-visible:outline-2";
const part = "border-t border-line pt-5";
const partTitle = "float-left mb-3 w-full text-lg font-semibold";

type Props = {
  startType: ListingType;
  onClose: () => void;
  onAdd: (item: Omit<Listing, "id">) => void;
};

const unit = (name: string, type: ListingType) => (name === "price" ? (type === "estate" ? "per plot" : "") : `a ${name}`);

export function AddListing({ startType, onClose, onAdd }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState<ListingType>(startType);
  const [chosen, setChosen] = useState<DealId[]>([deals[startType][0].id]);
  const [showPrice, setShowPrice] = useState(true);
  const [instalments, setInstalments] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function pickType(next: ListingType) {
    setType(next);
    setChosen([deals[next][0].id]);
    setError("");
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (site.adminViewOnly) return;
    const form = new FormData(event.currentTarget);
    const read = (name: string) => String(form.get(name) ?? "").trim();
    const title = read("title");
    if (!title) return setError("Give the listing a title.");
    if (!chosen.length) return setError("Choose at least one: for sale, for rent or short stay.");
    // The first price typed is the one shown in the list
    const prices = deals[type].filter((deal) => chosen.includes(deal.id)).flatMap((deal) => deal.prices.map((price) => ({ deal: deal.id, name: price.name, amount: Number(read(`${deal.id}-${price.name}`).replace(/[^\d]/g, "")) })));
    const missing = deals[type].find((deal) => chosen.includes(deal.id) && !prices.some((price) => price.deal === deal.id && price.amount));
    if (showPrice && missing) return setError(`Enter a price for "${missing.label}", or turn off Show the price.`);
    const main = prices.find((price) => price.amount);
    onAdd({
      type,
      title,
      place: read("place"),
      price: showPrice && main ? main.amount : null,
      per: main ? unit(main.name, type) : "",
      status: form.get("live") ? "Live" : "Hidden",
      home: form.get("home") === "on",
      deals: deals[type].filter((deal) => chosen.includes(deal.id)).map((deal) => deal.label),
    });
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="add-title"
      className="m-0 ml-auto h-svh max-h-none w-full max-w-2xl overflow-y-auto bg-ash p-5 text-white backdrop:bg-black/70 sm:p-8"
    >
      <div className="flex items-center justify-between">
        <h2 id="add-title" className="wide text-2xl">Add a listing</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 flex size-11 items-center justify-center"><X aria-hidden /></button>
      </div>
      <form onSubmit={save} noValidate className="mt-6 space-y-7">
        <fieldset>
          <legend className="mb-2 font-semibold">What is it?</legend>
          <div className="flex flex-wrap gap-2">
            {listingTypes.map((item) => (
              <label key={item.id} className={`${chip} capitalize`}>
                <input type="radio" name="type" value={item.id} checked={type === item.id} onChange={() => pickType(item.id)} className="sr-only" />
                {item.one}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block"><span className="mb-2 block font-semibold">Title</span><input name="title" className={field} placeholder="What visitors will see first" /></label>
        <label className="block"><span className="mb-2 block font-semibold">About it</span><textarea name="about" rows={4} className={`${field} py-3`} placeholder="Two or three sentences in your own words" /></label>

        <fieldset className={part}>
          <legend className={partTitle}>Pictures</legend>
          <div className="clear-both grid grid-cols-3 gap-2 sm:grid-cols-4">
            {photos.map((photo, index) => (
              <span key={photo} className="relative block aspect-square">
                <Image src={photo} alt={`Picture ${index + 1}`} fill unoptimized className="object-cover" />
                {index === 0 && <span className="absolute left-0 top-0 bg-white px-2 py-1 text-xs font-semibold text-ink">First</span>}
                <button type="button" onClick={() => setPhotos((all) => all.filter((one) => one !== photo))} aria-label={`Remove picture ${index + 1}`} className="absolute right-0 top-0 flex size-11 items-center justify-center bg-black/70"><X aria-hidden className="size-4" /></button>
              </span>
            ))}
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-white/50 text-center text-sm hover:border-white has-focus-visible:outline-2">
              <ImagePlus aria-hidden className="size-6" /> Add pictures
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                className="sr-only"
                onChange={(event) => {
                  const files = [...(event.target.files ?? [])].map((file) => URL.createObjectURL(file));
                  setPhotos((all) => [...all, ...files].slice(0, 12));
                  event.target.value = "";
                }}
              />
            </label>
          </div>
        </fieldset>

        <fieldset className={part}>
          <legend className={partTitle}>Location</legend>
          <div className="clear-both grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-2 block font-semibold">State</span><select name="place" className={field}>{site.cities.map((city) => <option key={city}>{city}</option>)}</select></label>
            <label className="block"><span className="mb-2 block font-semibold">Area visitors see</span><input name="area" className={field} placeholder={type === "car" ? "Showroom" : "Off the airport road"} /></label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block font-semibold">Exact address, private</span>
              <span className="mb-2 block text-sm text-mist">Only you see this. It never goes on the website.</span>
              <input name="private-address" className={field} autoComplete="off" />
            </label>
          </div>
        </fieldset>

        <fieldset className={part} key={`${type}-details`}>
          <legend className={partTitle}>Details</legend>
          <div className="clear-both grid gap-4 sm:grid-cols-2">{details[type].map((item) => <Detail key={item.name} item={item} />)}</div>
          {comforts[type] && (
            <div className="mt-5">
              <p className="mb-2 font-semibold">What it has</p>
              <div className="flex flex-wrap gap-2">
                {comforts[type].map((item) => <label key={item} className={chip}><input type="checkbox" name="comforts" value={item} className="sr-only" />{item}</label>)}
              </div>
            </div>
          )}
        </fieldset>

        {type === "estate" && <PlotBuilder />}

        <fieldset className={part}>
          <legend className={partTitle}>Sale, rent and price</legend>
          <div className="clear-both">
            {deals[type].length > 1 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {deals[type].map((deal) => (
                  <label key={deal.id} className={chip}>
                    <input type="checkbox" checked={chosen.includes(deal.id)} onChange={(event) => setChosen((all) => (event.target.checked ? [...all, deal.id] : all.filter((id) => id !== deal.id)))} className="sr-only" />
                    {deal.label}
                  </label>
                ))}
              </div>
            )}
            {showPrice ? (
              <div className="space-y-5">
                {deals[type].filter((deal) => chosen.includes(deal.id)).map((deal) => (
                  <div key={`${type}-${deal.id}`} className="grid gap-4 sm:grid-cols-3">
                    {deal.prices.map((price) => (
                      <label key={price.name} className="block"><span className="mb-2 block font-semibold">{price.label}</span><input name={`${deal.id}-${price.name}`} inputMode="numeric" className={field} placeholder="Amount in ₦" /></label>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-mist">Visitors will see &ldquo;Price on request&rdquo;.</p>
            )}
          </div>
          <div className="mt-4 divide-y divide-line border-y border-line">
            <Switch name="show" label="Show the price" checked={showPrice} onChange={setShowPrice} />
            <Switch name="negotiable" label="Negotiable" />
            <Switch name="instalments" label="Can be paid in instalments" checked={instalments} onChange={setInstalments} />
            {instalments && (
              <div className="grid gap-4 py-4 sm:grid-cols-2">
                <label className="block"><span className="mb-2 block font-semibold">First payment</span><input name="deposit" inputMode="numeric" className={field} placeholder="Amount in ₦" /></label>
                <label className="block"><span className="mb-2 block font-semibold">Months to finish</span><input name="months" inputMode="numeric" className={field} placeholder="6" /></label>
              </div>
            )}
            <Switch name="viewing" label="Open for viewing" />
            {type === "car" && <Switch name="swap" label="Swap considered" />}
            {type === "car" && chosen.includes("rent") && <Switch name="driver" label="Comes with a driver" />}
            {type !== "car" && <Switch name="agency" label="Agency fee applies" />}
            {type !== "car" && <Switch name="legal" label="Legal fee applies" />}
          </div>
        </fieldset>

        <div className="divide-y divide-line border-y border-line">
          <Switch name="live" label="Put it on the website now" />
          {type !== "car" && <Switch name="home" label="Also show it on the Ask Middleman home page" />}
        </div>
        <p aria-live="polite" className="text-[#ffb4a6]">{error}</p>
        {site.adminViewOnly && <p className="text-mist">View only for now, so this form cannot save yet.</p>}
        <button type="submit" disabled={site.adminViewOnly} className="min-h-12 w-full bg-white font-semibold text-ink hover:bg-stone disabled:opacity-50">Save listing</button>
      </form>
    </dialog>
  );
}

function Detail({ item }: { item: Field }) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{item.label}</span>
      {item.options ? <select name={item.name} className={field}>{item.options.map((option) => <option key={option}>{option}</option>)}</select> : <input name={item.name} className={field} placeholder={item.hint} />}
    </label>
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
