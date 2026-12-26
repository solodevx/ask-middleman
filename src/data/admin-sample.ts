export const listingTypes = [
  { id: "land", label: "Land", one: "land", image: "/placeholders/estate.webp" },
  { id: "house", label: "Houses", one: "house", image: "/placeholders/house.webp" },
  { id: "estate", label: "Estates", one: "estate", image: "/placeholders/land.webp" },
  { id: "suite", label: "Suites", one: "suite", image: "/placeholders/suite.webp" },
  { id: "car", label: "Cars", one: "car", image: "/placeholders/car-rx350.webp" },
] as const;

export type ListingType = (typeof listingTypes)[number]["id"];
export type Status = "Live" | "Hidden" | "Sold";

export type Listing = {
  id: number;
  type: ListingType;
  title: string;
  place: string;
  price: number | null;
  per: string;
  status: Status;
  home: boolean;
  deals: string[];
};

export type Enquiry = {
  id: number;
  name: string;
  about: string;
  message: string;
  when: string;
  answered: boolean;
};

export const sampleListings: Listing[] = [
  { id: 1, type: "land", title: "Sample plots, 100ft x 100ft", place: "Benin", price: 1000000, per: "per plot", status: "Live", home: true, deals: ["For sale"] },
  { id: 2, type: "house", title: "Sample five-bedroom duplex", place: "Lagos", price: null, per: "", status: "Live", home: true, deals: ["For sale"] },
  { id: 3, type: "suite", title: "Sample two-bedroom suite", place: "Benin", price: 1000, per: "a night", status: "Live", home: true, deals: ["Short stay"] },
  { id: 4, type: "estate", title: "Sample estate, 40 plots left", place: "Ogun", price: 1000000, per: "per plot", status: "Live", home: true, deals: ["For sale"] },
  { id: 5, type: "land", title: "Sample farmland, 10 acres", place: "Ogun", price: 1000000, per: "per acre", status: "Hidden", home: false, deals: ["For sale"] },
  { id: 6, type: "car", title: "Sample saloon, automatic", place: "Benin", price: 1000000, per: "", status: "Hidden", home: false, deals: ["For sale", "For rent"] },
  { id: 7, type: "land", title: "Sample corner plot", place: "Abuja", price: 1000000, per: "", status: "Sold", home: false, deals: ["For sale"] },
  { id: 8, type: "house", title: "Sample bungalow, newly built", place: "Benin", price: 1000000, per: "", status: "Live", home: false, deals: ["For sale"] },
];

export const sampleEnquiries: Enquiry[] = [
  { id: 1, name: "Sample buyer 1", about: "Sample plots, 100ft x 100ft", message: "Is this still available? I can come for inspection on Saturday.", when: "Today", answered: false },
  { id: 2, name: "Sample guest 2", about: "Sample two-bedroom suite", message: "How much for three nights next week?", when: "Today", answered: false },
  { id: 3, name: "Sample seller 3", about: "Wants to sell a property", message: "I have two plots I want to sell. What do you need from me?", when: "Yesterday", answered: true },
];
