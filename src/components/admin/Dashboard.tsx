"use client";

import { Building2, CarFront, Home, LayoutGrid, LandPlot, BedDouble, MessageSquare, Plus, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AddListing } from "@/components/admin/AddListing";
import { site } from "@/config/site";
import {
  listingTypes,
  sampleEnquiries,
  sampleListings,
  type Listing,
  type ListingType,
  type Status,
} from "@/data/admin-sample";

type Section = "overview" | "enquiries" | ListingType;

const icons = { land: LandPlot, house: Home, estate: Building2, suite: BedDouble, car: CarFront };
const statuses: Status[] = ["Live", "Hidden", "Sold"];
const statusDot: Record<Status, string> = { Live: "bg-[#7fd6a0]", Hidden: "bg-[#8b8b8b]", Sold: "bg-[#e9b45f]" };

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
const priceText = (item: Listing) =>
  item.price === null ? "Price on request" : `${naira.format(item.price)}${item.per ? ` ${item.per}` : ""}`;
const imageFor = (type: ListingType) => listingTypes.find((item) => item.id === type)!.image;

export function Dashboard() {
  const [section, setSection] = useState<Section>("overview");
  const [listings, setListings] = useState(sampleListings);
  const [enquiries, setEnquiries] = useState(sampleEnquiries);
  const [search, setSearch] = useState("");
  const [showCars, setShowCars] = useState(false);
  const [adding, setAdding] = useState(false);

  const type = listingTypes.find((item) => item.id === section);
  const waiting = enquiries.filter((item) => !item.answered).length;

  const shown = useMemo(() => {
    const words = search.trim().toLowerCase();
    return listings.filter(
      (item) =>
        (!type || item.type === type.id) &&
        (!words || `${item.title} ${item.place}`.toLowerCase().includes(words)),
    );
  }, [listings, search, type]);

  const count = (id: ListingType, status?: Status) =>
    listings.filter((item) => item.type === id && (!status || item.status === status)).length;

  const menu: { id: Section; label: string; Icon: typeof Home; badge?: number }[] = [
    { id: "overview", label: "Overview", Icon: LayoutGrid },
    ...listingTypes.map((item) => ({ id: item.id, label: item.label, Icon: icons[item.id], badge: count(item.id) })),
    { id: "enquiries", label: "Enquiries", Icon: MessageSquare, badge: waiting },
  ];

  const heading = type?.label ?? (section === "enquiries" ? "Enquiries" : "Overview");

  return (
    <div className="min-h-svh bg-[#191919] lg:grid lg:grid-cols-[236px_1fr]">
      <aside className="sticky top-0 z-20 bg-coal lg:flex lg:h-svh lg:flex-col lg:border-r lg:border-line lg:px-4 lg:py-6">
        <div className="flex items-center justify-between px-5 pt-4 lg:block lg:px-3 lg:pt-0">
          <p className="wide text-lg uppercase leading-none">Ask Middleman</p>
          <Link href="/" className="flex min-h-11 items-center text-sm text-mist underline underline-offset-4 hover:text-white lg:mt-1">View website</Link>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 [scrollbar-width:none] lg:mt-5 lg:flex-col lg:px-0 lg:pb-0">
          {menu.map(({ id, label, Icon, badge }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              aria-current={section === id ? "page" : undefined}
              className="flex min-h-11 shrink-0 items-center gap-3 px-3 text-[15px] text-white/75 hover:bg-white/5 hover:text-white aria-[current=page]:bg-white aria-[current=page]:font-semibold aria-[current=page]:text-ink"
            >
              <Icon aria-hidden className="size-[18px]" />
              {label}
              {badge !== undefined && <span className="ml-auto tabular-nums opacity-70">{badge}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 px-5 pb-16 pt-6 lg:px-9">
        <p className="mb-6 border border-line px-4 py-3 text-sm text-mist">
          View only for now. Everything here is sample data. Open any page or the Add listing form to see how it works. Saving comes next, with your own login.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="wide text-3xl">{heading}</h1>
          <button type="button" onClick={() => setAdding(true)} className="flex min-h-11 items-center gap-2 bg-white px-5 font-semibold text-ink hover:bg-stone">
            <Plus aria-hidden className="size-5" /> Add listing
          </button>
        </div>

        {section === "overview" && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {listingTypes.map((item) => (
              <button key={item.id} type="button" onClick={() => setSection(item.id)} className="group relative isolate flex min-h-40 flex-col justify-between overflow-hidden bg-smoke p-4 text-left">
                <Image src={item.image} alt="" fill sizes="260px" className="-z-10 object-cover opacity-45 grayscale transition-opacity group-hover:opacity-70" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 to-black/20" />
                <span className="font-semibold">{item.label}</span>
                <span>
                  <span className="wide block text-4xl leading-none tabular-nums">{count(item.id, "Live")}</span>
                  <span className="mt-2 block text-sm text-white/80">
                    live, {count(item.id, "Hidden")} hidden, {count(item.id, "Sold")} sold
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}

        {section === "car" && (
          <label className="mt-6 flex min-h-14 cursor-pointer items-center justify-between gap-6 bg-smoke px-5 py-3">
            <span>
              <span className="block font-semibold">Show cars on the website</span>
              <span className="text-sm text-mist">Off means visitors never see the car section.</span>
            </span>
            <input type="checkbox" role="switch" disabled={site.adminViewOnly} checked={showCars} onChange={(event) => setShowCars(event.target.checked)} className="size-6 accent-white" />
          </label>
        )}

        <div className={section === "overview" ? "mt-8 grid items-start gap-8 xl:grid-cols-[1.75fr_1fr]" : "mt-8"}>
          {section !== "enquiries" && (
            <section aria-label="Listings" className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{type ? `All ${type.label.toLowerCase()}` : "All listings"}</h2>
                <label className="flex min-h-11 w-full items-center gap-2 border border-line bg-coal px-3 focus-within:border-white sm:w-64">
                  <Search aria-hidden className="size-4 text-mist" />
                  <span className="sr-only">Search listings</span>
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Title or city" className="w-full bg-transparent text-base outline-none placeholder:text-mist" />
                </label>
              </div>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {shown.map((item) => (
                  <li key={item.id} className="grid grid-cols-[64px_1fr] items-center gap-x-4 gap-y-3 py-3 sm:grid-cols-[72px_1fr_auto]">
                    <span className="relative block aspect-square overflow-hidden bg-smoke">
                      <Image src={imageFor(item.type)} alt="" fill sizes="72px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{item.title}</span>
                      <span className="mt-1 block text-[15px] text-mist">{item.deals.join(", ")} in {item.place}, {priceText(item)}</span>
                    </span>
                    <span className="col-start-2 flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-start-auto">
                    {item.type !== "car" && <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[15px]">
                      <input
                        type="checkbox"
                        disabled={site.adminViewOnly}
                        checked={item.home}
                        onChange={(event) =>
                          setListings((all) => all.map((one) => (one.id === item.id ? { ...one, home: event.target.checked } : one)))
                        }
                        className="size-5 accent-white"
                      />
                      On home page
                    </label>}
                    <label className="flex min-h-11 w-fit items-center gap-2 border border-line pl-3">
                      <span aria-hidden className={`size-2.5 rounded-full ${statusDot[item.status]}`} />
                      <span className="sr-only">Status of {item.title}</span>
                      <select
                        disabled={site.adminViewOnly}
                        value={item.status}
                        onChange={(event) =>
                          setListings((all) => all.map((one) => (one.id === item.id ? { ...one, status: event.target.value as Status } : one)))
                        }
                        className="min-h-11 bg-transparent pr-3 text-[15px] outline-none"
                      >
                        {statuses.map((status) => (
                          <option key={status} className="bg-coal">{status}</option>
                        ))}
                      </select>
                    </label>
                    </span>
                  </li>
                ))}
                {shown.length === 0 && (
                  <li className="py-10 text-mist">{search ? "Nothing matches that search. Try a city or part of the title." : `No ${type?.label.toLowerCase() ?? "listings"} yet. Use Add listing to create the first one.`}</li>
                )}
              </ul>
            </section>
          )}

          {(section === "overview" || section === "enquiries") && (
            <section aria-label="Enquiries" className={section === "enquiries" ? "max-w-3xl" : undefined}>
              <div className="flex min-h-11 items-center justify-between">
                <h2 className="text-lg font-semibold">Enquiries</h2>
                <p className="text-[15px] text-mist">{waiting} waiting</p>
              </div>
              <ul className="mt-4 space-y-3">
                {enquiries.map((item) => (
                  <li key={item.id} className={`p-4 ${item.answered ? "bg-coal text-white/70" : "bg-smoke"}`}>
                    <p className="flex justify-between gap-3 font-semibold">{item.name}<span className="font-normal text-mist">{item.when}</span></p>
                    <p className="mt-1 text-[15px] text-mist">{item.about}</p>
                    <p className="mt-2 leading-relaxed">{item.message}</p>
                    <button
                      type="button"
                      disabled={site.adminViewOnly}
                      onClick={() => setEnquiries((all) => all.map((one) => (one.id === item.id ? { ...one, answered: !one.answered } : one)))}
                      className="mt-2 min-h-11 text-[15px] font-semibold underline underline-offset-4 hover:no-underline disabled:opacity-60"
                    >
                      {item.answered ? "Mark as waiting" : "Mark as answered"}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      {adding && (
        <AddListing
          startType={type?.id ?? "land"}
          onClose={() => setAdding(false)}
          onAdd={(item) => {
            setListings((all) => [{ ...item, id: Math.max(0, ...all.map((one) => one.id)) + 1 }, ...all]);
            setSection(item.type);
            setSearch("");
            setAdding(false);
          }}
        />
      )}
    </div>
  );
}
