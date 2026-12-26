import { brandById, type BrandId } from "@/config/brands";
import { site } from "@/config/site";

export type Listing = {
  slug: string;
  brand: BrandId;
  type: string;
  title: string;
  city: string;
  area: string;
  price: number | null;
  per: string;
  // Shown on the card
  brief: string;
  // Shown in the table on its own page
  facts: [string, string][];
  extras: string[];
  about: string;
  images: string[];
  sold?: boolean;
  // How it can be taken. A car or a house can be for sale and for rent at once
  deals: Deal[];
  // Prices for renting and for short stays
  rates?: Rate[];
  car?: Car;
};

export type Deal = "sale" | "rent" | "stay";
export type Rate = { price: number; per: "day" | "night" | "week" | "month" | "year" };
export type Car = {
  make: string;
  model: string;
  year: number;
  mileage: string;
  seats: number;
  fuel: string;
  // The car without its background, and where it sits on the full photo, in percent
  cut: { src: string; width: number; height: number; left: number; top: number; size: number };
};

export const types: Record<BrandId, { id: string; label: string; one: string }[]> = {
  land: [
    { id: "plot", label: "Plots", one: "Plot" },
    { id: "acres", label: "Acres and farmland", one: "Acres" },
    { id: "estate", label: "Estates", one: "Estate" },
  ],
  stay: [
    { id: "suite", label: "Suites", one: "Suite" },
    { id: "apartment", label: "Apartments", one: "Apartment" },
    { id: "house", label: "Houses", one: "House" },
  ],
  cars: [
    { id: "suv", label: "SUVs", one: "SUV" },
    { id: "saloon", label: "Saloons", one: "Saloon" },
    { id: "pickup", label: "Pickups", one: "Pickup" },
    { id: "coupe", label: "Coupes", one: "Coupe" },
  ],
};

export const dealNames: Record<BrandId, { id: Deal; label: string }[]> = {
  land: [],
  stay: [{ id: "stay", label: "Short stay" }, { id: "rent", label: "Rent" }, { id: "sale", label: "Buy" }],
  cars: [{ id: "sale", label: "Buy" }, { id: "rent", label: "Rent" }],
};

export const budgets: Record<BrandId, Record<Deal, number[]>> = {
  land: { sale: [2_000_000, 5_000_000, 20_000_000, 50_000_000], rent: [], stay: [] },
  stay: { sale: [150_000_000, 300_000_000, 500_000_000], rent: [5_000_000, 10_000_000, 20_000_000], stay: [60_000, 90_000, 120_000] },
  cars: { sale: [15_000_000, 30_000_000, 60_000_000, 120_000_000], rent: [60_000, 100_000, 200_000], stay: [] },
};

const p = (name: string) => `/placeholders/${name}.webp`;

type CarRow = [slug: string, photo: string, make: string, model: string, type: string, city: string, year: number, mileage: string, seats: number, colour: string, sale: number | null, day: number | null, extras: string[], about: string, cut: [number, number, number, number, number]];

const carRows: CarRow[] = [
  ["lexus-rx-350", "rx350", "Lexus", "RX 350", "suv", "Lagos", 2017, "62,000 km", 5, "Black", 48_000_000, 150_000, ["Negotiable", "Open for viewing", "Swap considered"], "The Lexus most people ask for first. Quiet inside, easy to resell, and parts are everywhere.", [1000, 502, 13.13, 20.85, 76.22]],
  ["toyota-corolla", "corolla", "Toyota", "Corolla", "saloon", "Edo", 2020, "41,000 km", 5, "White", 26_000_000, 60_000, ["Can be paid in parts", "Open for viewing"], "Simple, light on fuel, and every mechanic knows it.", [1000, 335, 12.69, 46.22, 74.91]],
  ["toyota-camry", "camry", "Toyota", "Camry", "saloon", "Abuja", 2021, "38,000 km", 5, "Grey", 38_000_000, 80_000, ["Negotiable", "Open for viewing"], "The sporty Camry, with dark wheels and a black roof.", [883, 435, 16.85, 26.83, 64.41]],
  ["toyota-highlander", "highlander", "Toyota", "Highlander", "suv", "Lagos", 2021, "45,000 km", 7, "Dark blue", 58_000_000, 140_000, ["Can be paid in parts", "Open for viewing"], "Three rows of seats, so the whole family goes in one car.", [806, 374, 11.89, 43.41, 58.79]],
  ["honda-accord", "accord", "Honda", "Accord", "saloon", "Edo", 2019, "52,000 km", 5, "Black", 32_000_000, 75_000, ["Negotiable", "Open for viewing"], "A wide, low saloon with a big boot and a lot of room at the back.", [1000, 491, 4.16, 20.61, 93.07]],
  ["toyota-hilux", "hilux", "Toyota", "Hilux", "pickup", "Ogun", 2018, "88,000 km", 5, "Silver", 42_000_000, 130_000, ["Open for viewing"], "Built for site work and bad roads, on all-terrain tyres.", [1000, 358, 11.52, 37.44, 74.03]],
  ["lexus-lx-570", "lx570", "Lexus", "LX 570", "suv", "Abuja", 2019, "49,000 km", 8, "White", 125_000_000, 300_000, ["Negotiable", "Open for viewing"], "The big Lexus. Eight seats, and it turns heads at every gate.", [1000, 457, 9.99, 17.68, 79.29]],
  ["toyota-rav4", "rav4", "Toyota", "RAV4", "suv", "Lagos", 2023, "17,000 km", 5, "Grey", 52_000_000, null, ["Can be paid in parts", "Open for viewing"], "Nearly new, and small enough for the city.", [1000, 525, 4.3, 24.27, 81.04]],
  ["land-cruiser", "land-cruiser", "Toyota", "Land Cruiser", "suv", "Abuja", 2024, "9,000 km", 7, "Dark grey", 145_000_000, 350_000, ["Open for viewing"], "The new square shape, strong on any road.", [978, 644, 14.51, 10.85, 71.33]],
  ["honda-cr-v", "cr-v", "Honda", "CR-V", "suv", "Edo", 2008, "134,000 km", 5, "Silver", 9_500_000, 50_000, ["Negotiable", "Can be paid in parts", "Open for viewing"], "The older CR-V that never seems to die. A good first SUV.", [850, 330, 21.15, 31.59, 62.0]],
  ["range-rover-sport", "range-rover", "Land Rover", "Range Rover Sport", "suv", "Lagos", 2020, "36,000 km", 5, "Grey", 118_000_000, 320_000, ["Negotiable", "Open for viewing"], "Dark wheels, red brakes and a very comfortable cabin.", [952, 503, 7.37, 20.85, 69.44]],
  ["mercedes-glc", "glc", "Mercedes-Benz", "GLC Coupe", "suv", "Lagos", 2018, "54,000 km", 5, "White", 62_000_000, 180_000, ["Negotiable", "Open for viewing"], "The sloping roof makes it look like a coupe, but you still sit high.", [844, 488, 22.98, 22.2, 61.56]],
  ["bmw-4-series", "bmw", "BMW", "4 Series", "coupe", "Abuja", 2016, "71,000 km", 4, "Blue", null, 200_000, ["Open for viewing"], "Two doors, bright blue, and made for a weekend. For rent only.", [1000, 305, 3.28, 43.05, 89.57]],
  ["hyundai-accent", "accent", "Hyundai", "Accent", "saloon", "Edo", 2018, "66,000 km", 5, "Black", 14_500_000, 45_000, ["Can be paid in parts", "Open for viewing"], "Cheap to run and easy to park. A good first car.", [1000, 547, 13.64, 12.93, 79.36]],
  ["porsche-macan", "macan", "Porsche", "Macan", "suv", "Lagos", 2022, "21,000 km", 5, "White", 135_000_000, 380_000, ["Negotiable", "Open for viewing"], "The small Porsche SUV. Quick, quiet and hardly driven.", [699, 467, 23.19, 43.05, 50.98]],
  ["ford-expedition", "expedition", "Ford", "Expedition", "suv", "Abuja", 2019, "58,000 km", 8, "White", 78_000_000, 220_000, ["Open for viewing", "Swap considered"], "Eight seats and room for all the bags. Made for family trips and convoys.", [747, 464, 26.77, 28.9, 54.49]],
];

const cars: Listing[] = carRows.map(([slug, photo, make, model, type, city, year, mileage, seats, colour, sale, day, extras, about, [width, height, left, top, size]]) => ({
  slug, brand: "cars", type, title: model.startsWith("Range Rover") ? model : `${make} ${model}`, city, area: "Showroom", price: sale, per: "", brief: `${year}, ${colour.toLowerCase()}, automatic`,
  facts: [["Year", String(year)], ["Mileage", mileage], ["Seats", String(seats)], ["Gearbox", "Automatic"], ["Fuel", "Petrol"], ["Colour", colour], ["Condition", "Foreign used"]],
  extras, about, images: [p(`car-${photo}`)],
  deals: [...(sale ? (["sale"] as const) : []), ...(day ? (["rent"] as const) : [])],
  rates: day ? [{ price: day, per: "day" }, { price: day * 6, per: "week" }] : undefined,
  car: { make, model, year, mileage, seats, fuel: "Petrol", cut: { src: p(`cut-${photo}`), width, height, left, top, size } },
}));

// In the order their logos stand on the Pointier page
export const carMakes = [
  { name: "Toyota", logo: "toyota" }, { name: "Lexus", logo: "lexus" }, { name: "Honda", logo: "honda" },
  { name: "Mercedes-Benz", logo: "mercedes-benz" }, { name: "Land Rover", logo: "land-rover" }, { name: "BMW", logo: "bmw" },
  { name: "Hyundai", logo: "hyundai" }, { name: "Porsche", logo: "porsche" }, { name: "Ford", logo: "ford" },
];

// Every listing here is a sample. The dashboard replaces this file once the database is built
export const listings: Listing[] = [
  { slug: "serviced-plots-benin", brand: "land", type: "plot", title: "Serviced plots with road and drainage", city: "Edo", area: "Off the airport road", price: 2_500_000, per: "per plot", brief: "100ft x 100ft, survey plan", facts: [["Length", "100 ft"], ["Width", "100 ft"], ["Area", "10,000 sq ft (929 sqm)"], ["Plots left", "12"], ["Papers", "Survey plan, deed of assignment"], ["Road", "Graded, with drainage"]], extras: ["Negotiable", "Can be paid in parts"], about: "Dry, level plots inside a planned layout. The roads are open, so you can drive to the plot you choose and stand on it before you decide. Each plot is 100 feet wide and 100 feet long, with a drain along the front so rain does not sit on the land. Block houses are already going up on the next street.", images: [p("estate"), p("plots-red"), p("estate-road")], deals: ["sale"] },
  { slug: "coastal-land-lagos", brand: "land", type: "plot", title: "Fenced land close to the sea", city: "Lagos", area: "Along the coastal road", price: 45_000_000, per: "total", brief: "Four plots together, fenced", facts: [["Total size", "Four plots"], ["Each plot", "60 ft x 120 ft"], ["Papers", "Governor's Consent"], ["Fence", "Block wall on three sides"], ["Good for", "A home or a small hotel"]], extras: ["Agency fee applies", "Legal fee applies"], about: "Four plots sold as one piece, fenced on three sides, with finished houses already standing around it. The land is flat and already sand filled, with the main road a short walk away. The owner wants to sell the four plots together, not one by one.", images: [p("land-coast"), p("plots-hill"), p("land-road")], deals: ["sale"] },
  { slug: "hillside-plot-abuja", brand: "land", type: "plot", title: "Hillside plot beside finished homes", city: "Abuja", area: "Close to the expressway", price: 18_000_000, per: "per plot", brief: "900 sqm, walled on one side", facts: [["Plot size", "900 sqm"], ["Papers", "C of O"], ["Road", "Tarred to the gate"], ["Power", "On the street"]], extras: ["Negotiable"], about: "A green plot in a street where most owners have already built. The road is tarred to the gate. The ground rises gently towards the back, which gives the upper floor of a house a clear view. Water and light are already on the street.", images: [p("plots-hill"), p("land-coast"), p("land-road")], deals: ["sale"] },
  { slug: "farmland-ogun", brand: "land", type: "acres", title: "Farmland by a village road", city: "Ogun", area: "Ten minutes from the main road", price: 1_800_000, per: "per acre", brief: "10 acres, sold from 1 acre", facts: [["Total size", "10 acres"], ["Smallest sale", "1 acre"], ["Papers", "Survey plan, family receipt"], ["Soil", "Farmed last season"]], extras: ["Can be paid in parts"], about: "Open farmland with a road through the middle. It was planted last season, so there is no bush to clear. It suits cassava, maize, a poultry or a fish pond. You can take one acre to start and ask for the ones beside it later.", images: [p("land-fields"), p("land-road"), p("plots-red")], deals: ["sale"] },
  { slug: "roadside-acres-benin", brand: "land", type: "acres", title: "Roadside acres for business", city: "Edo", area: "On the bypass", price: null, per: "", brief: "6 acres facing the road", facts: [["Total size", "6 acres"], ["Papers", "C of O"], ["Frontage", "Faces the main road"], ["Good for", "Warehouse, filling station, school"]], extras: ["Agency fee applies"], about: "Six acres with a long front on a busy road. It suits a business that needs trucks to get in and out. The front runs along the road, so it can be seen from far. The land is level enough to start clearing at once.", images: [p("land-road"), p("estate-road"), p("land-fields")], deals: ["sale"] },
  { slug: "red-roof-estate-ogun", brand: "land", type: "estate", title: "Red Roof Estate", city: "Ogun", area: "Near the Lagos border", price: 3_200_000, per: "per plot", brief: "50 plots, roads finished", facts: [["Total size", "15 acres"], ["Plot sizes", "50ft x 100ft and 100ft x 100ft"], ["Stage", "Roads finished, houses going up"], ["Papers", "Global C of O"]], extras: ["Can be paid in parts", "Legal fee applies"], about: "A planned estate with finished roads and the first houses going up. Choose your plot on the layout, then come and see it. There is one gate, wide streets and space left for a play area. Corner plots cost a little more than the rest.", images: [p("estate-roofs"), p("estate-road"), p("estate")], deals: ["sale"] },

  { slug: "champagne-suite-benin", brand: "stay", type: "suite", title: "The Champagne Suite", city: "Edo", area: "GRA", price: 85_000, per: "per night", brief: "1 bedroom, sleeps 2", facts: [["Bedrooms", "1"], ["Sleeps", "2"], ["Shortest stay", "1 night"], ["Kitchen", "Private"]], extras: ["Wi-Fi", "Parking", "Air conditioning"], about: "A wide bedroom with floor-to-ceiling curtains, a sitting corner by the window and its own kitchen. There is a wardrobe, a work table and a private bathroom with hot water. It suits one person or a couple.", images: [p("suite-light"), p("room-cream"), p("suite-grey")], deals: ["stay"], rates: [{ price: 85_000, per: "night" }, { price: 525_000, per: "week" }, { price: 1_850_000, per: "month" }] },
  { slug: "blue-suite-lagos", brand: "stay", type: "suite", title: "The Blue Suite", city: "Lagos", area: "Lekki", price: 95_000, per: "per night", brief: "1 bedroom, sleeps 2", facts: [["Bedrooms", "1"], ["Sleeps", "2"], ["Shortest stay", "2 nights"], ["Kitchen", "Private"]], extras: ["Wi-Fi", "Parking", "Air conditioning"], about: "Dark wood, soft lamps and a deep bed. Quiet enough to sleep late, close enough to go out. The bathroom is private and the kitchen has what you need for breakfast. Restaurants and the beach road are a short drive away.", images: [p("suite-blue"), p("room-green"), p("lounge")], deals: ["stay"], rates: [{ price: 95_000, per: "night" }, { price: 590_000, per: "week" }, { price: 2_100_000, per: "month" }] },
  { slug: "city-view-apartment-abuja", brand: "stay", type: "apartment", title: "Two-bedroom apartment with a city view", city: "Abuja", area: "Wuse", price: 120_000, per: "per night", brief: "2 bedrooms, sleeps 4", facts: [["Bedrooms", "2"], ["Sleeps", "4"], ["Shortest stay", "2 nights"], ["Kitchen", "Fitted"]], extras: ["Wi-Fi", "Lift", "Air conditioning"], about: "Two bedrooms high above the street, with a sitting room that gets the morning sun. Each bedroom has its own bathroom, and the kitchen is fitted. Take it for a night, or rent it for the year.", images: [p("suite-grey"), p("room-plants"), p("room-cream")], deals: ["stay", "rent"], rates: [{ price: 120_000, per: "night" }, { price: 745_000, per: "week" }, { price: 2_650_000, per: "month" }, { price: 9_000_000, per: "year" }] },
  { slug: "garden-apartment-benin", brand: "stay", type: "apartment", title: "Garden apartment for longer stays", city: "Edo", area: "Ugbor", price: 60_000, per: "per night", brief: "2 bedrooms, sleeps 4", facts: [["Bedrooms", "2"], ["Sleeps", "4"], ["Shortest stay", "3 nights"], ["Kitchen", "Fitted"]], extras: ["Wi-Fi", "Parking", "Weekly price"], about: "A calm ground-floor apartment for families and work trips. Ask me for the weekly price. The sitting room opens to a small green yard, and there is parking inside the compound. It is quiet at night.", images: [p("room-green"), p("room-plants"), p("suite-light")], deals: ["stay"], rates: [{ price: 60_000, per: "night" }, { price: 370_000, per: "week" }, { price: 1_300_000, per: "month" }] },
  { slug: "white-villa-lagos", brand: "stay", type: "house", title: "White villa with a pool", city: "Lagos", area: "Ikoyi", price: 450_000_000, per: "total", brief: "5 bedrooms, for sale", facts: [["Bedrooms", "5"], ["Bathrooms", "6"], ["Land size", "1,200 sqm"], ["Papers", "Governor's Consent"], ["Parking", "Four cars"]], extras: ["Negotiable", "Agency fee applies"], about: "Two floors opening on to a pool, with timber ceilings and a wide balcony. Finished and ready to move in. All five bedrooms have their own bathroom. There is a room for staff, a store, and space for four cars inside the gate.", images: [p("villa-pool"), p("house-palms"), p("room-cream")], deals: ["sale"] },
  { slug: "courtyard-house-abuja", brand: "stay", type: "house", title: "Courtyard house with a double garage", city: "Abuja", area: "Maitama", price: 280_000_000, per: "total", brief: "4 bedrooms, for sale or rent", facts: [["Bedrooms", "4"], ["Bathrooms", "5"], ["Land size", "1,000 sqm"], ["Papers", "C of O"], ["Parking", "Double garage"]], extras: ["Agency fee applies", "Legal fee applies"], about: "A long, private house with a planted driveway and a garage for two cars. The sitting room and the dining room both open to the courtyard. You can buy it, or rent it for a year at a time.", images: [p("villa-night"), p("villa-wide"), p("room-plants")], deals: ["sale", "rent"], rates: [{ price: 18_000_000, per: "year" }] },
  { slug: "city-duplex-lagos", brand: "stay", type: "house", title: "Five-bedroom city duplex", city: "Lagos", area: "Lekki", price: 190_000_000, per: "total", brief: "5 bedrooms, for sale", facts: [["Bedrooms", "5"], ["Bathrooms", "6"], ["Land size", "450 sqm"], ["Papers", "Deed of assignment"], ["Parking", "Three cars"]], extras: ["Negotiable", "Can be paid in parts"], about: "A new duplex with two balconies, a gated front and warm timber around the entrance. There is a sitting room on each floor, a fitted kitchen and a room for staff. The street is gated and tarred.", images: [p("house-front"), p("house-pool"), p("room-green")], deals: ["sale"] },

  ...cars,
];

export const allSamples = site.showPlaceholderTags;

export const listingsOf = (brand: BrandId) => listings.filter((item) => item.brand === brand);
export const findListing = (brand: BrandId, slug: string) => listings.find((item) => item.brand === brand && item.slug === slug);
export const hrefOf = (item: Listing) => `${brandById[item.brand].href}/${item.slug}`;
export const typeName = (item: Listing) => types[item.brand].find((type) => type.id === item.type)!.one;

const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
export const money = (amount: number) => naira.format(amount);
export const rateOf = (rate: Rate) => `${money(rate.price)} a ${rate.per}`;

const rentRate = (item: Listing) => item.rates?.find((rate) => rate.per === "day" || rate.per === "year");
const stayRate = (item: Listing) => item.rates?.find((rate) => rate.per === "night");

// The number a budget or a sort is compared with
export function amountFor(item: Listing, deal?: Deal | "") {
  if (deal === "rent") return rentRate(item)?.price ?? null;
  if (deal === "stay") return stayRate(item)?.price ?? null;
  return item.deals.includes("sale") ? item.price : (stayRate(item) ?? rentRate(item))?.price ?? null;
}
export function rentPrice(item: Listing) {
  const rate = rentRate(item);
  return rate ? rateOf(rate) : "";
}

export const priceOf = (item: Listing) =>
  item.price === null && !item.deals.includes("sale") && item.rates ? rateOf(item.rates[0]) : item.price === null ? "Price on request" : `${money(item.price)}${item.per && item.per !== "total" ? ` ${item.per}` : ""}`;

// Home page: one piece of land, one house, one suite
export const homePicks = ["serviced-plots-benin", "city-duplex-lagos", "blue-suite-lagos"].map((slug) => listings.find((item) => item.slug === slug)!);
