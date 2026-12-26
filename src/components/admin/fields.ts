import type { ListingType } from "@/data/admin-sample";

export type Field = { name: string; label: string; hint?: string; options?: string[] };
export type DealId = "sale" | "rent" | "stay";

// How each kind of listing can be taken, and which prices go with it
export const deals: Record<ListingType, { id: DealId; label: string; prices: Field[] }[]> = {
  land: [{ id: "sale", label: "For sale", prices: [{ name: "price", label: "Price" }] }],
  estate: [{ id: "sale", label: "For sale", prices: [{ name: "price", label: "Price per plot, from" }] }],
  house: [
    { id: "sale", label: "For sale", prices: [{ name: "price", label: "Sale price" }] },
    { id: "rent", label: "For rent", prices: [{ name: "year", label: "Rent a year" }] },
    { id: "stay", label: "Short stay", prices: [{ name: "night", label: "A night" }, { name: "week", label: "A week" }, { name: "month", label: "A month" }] },
  ],
  suite: [
    { id: "stay", label: "Short stay", prices: [{ name: "night", label: "A night" }, { name: "week", label: "A week" }, { name: "month", label: "A month" }] },
    { id: "rent", label: "For rent", prices: [{ name: "year", label: "Rent a year" }] },
    { id: "sale", label: "For sale", prices: [{ name: "price", label: "Sale price" }] },
  ],
  car: [
    { id: "sale", label: "For sale", prices: [{ name: "price", label: "Sale price" }] },
    { id: "rent", label: "For rent", prices: [{ name: "day", label: "A day" }, { name: "week", label: "A week" }] },
  ],
};

export const paperNames = ["C of O", "Governor's Consent", "Deed of assignment", "Survey plan", "Family receipt", "Other"];

export const details: Record<ListingType, Field[]> = {
  land: [
    { name: "kind", label: "Kind of land", options: ["Plot", "Acres", "Farmland"] },
    { name: "size", label: "Size", hint: "100ft x 100ft" },
    { name: "left", label: "How many are left", hint: "12" },
    { name: "papers", label: "Papers", options: paperNames },
    { name: "road", label: "Road", hint: "Tarred to the gate" },
    { name: "use", label: "Good for", hint: "A home, a shop, a farm" },
  ],
  estate: [
    { name: "size", label: "Total size", hint: "15 acres" },
    { name: "stage", label: "Work so far", hint: "Roads finished" },
    { name: "papers", label: "Papers", options: paperNames },
  ],
  house: [
    { name: "kind", label: "Kind of house", options: ["Duplex", "Bungalow", "Terrace", "Villa", "Block of flats"] },
    { name: "beds", label: "Bedrooms", hint: "5" },
    { name: "baths", label: "Bathrooms", hint: "6" },
    { name: "parking", label: "Parking", hint: "Three cars" },
    { name: "papers", label: "Papers", options: paperNames },
    { name: "state", label: "Condition", options: ["Newly built", "Good", "Needs work"] },
  ],
  suite: [
    { name: "kind", label: "Kind of place", options: ["Suite", "Apartment"] },
    { name: "beds", label: "Bedrooms", hint: "1" },
    { name: "baths", label: "Bathrooms", hint: "1" },
    { name: "sleeps", label: "Sleeps", hint: "2" },
    { name: "least", label: "Shortest stay, nights", hint: "1" },
    { name: "kitchen", label: "Kitchen", options: ["Private", "Fitted", "Shared", "None"] },
  ],
  car: [
    { name: "make", label: "Make", hint: "Toyota" },
    { name: "model", label: "Model", hint: "Camry" },
    { name: "year", label: "Year", hint: "2020" },
    { name: "body", label: "Body", options: ["SUV", "Saloon", "Pickup", "Coupe", "Bus"] },
    { name: "mileage", label: "Mileage, km", hint: "45,000" },
    { name: "seats", label: "Seats", hint: "5" },
    { name: "gearbox", label: "Gearbox", options: ["Automatic", "Manual"] },
    { name: "fuel", label: "Fuel", options: ["Petrol", "Diesel", "Hybrid", "Electric"] },
    { name: "colour", label: "Colour", hint: "Black" },
    { name: "condition", label: "Condition", options: ["Brand new", "Foreign used", "Nigerian used"] },
  ],
};

export const comforts: Partial<Record<ListingType, string[]>> = {
  house: ["Fence and gate", "Borehole", "Generator", "Solar", "Swimming pool", "Boys' quarters"],
  suite: ["Wi-Fi", "Air conditioning", "Parking", "Generator", "Smart TV", "Swimming pool", "Security"],
  estate: ["Gate house", "Drainage", "Street lights", "Perimeter fence"],
};
