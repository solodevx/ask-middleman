export const hero = {
  text: "I'm Darlington. I help people find the right land, the right house, or a good place to stay, and I see the deal through to the end.",
};

export const about = {
  first:
    "People come to me with a budget and a question. I find the property, go through the papers with them, take them to see it, and stay until it is settled.",
  second:
    "I work in Benin, Lagos, Abuja and Ogun. The Exclusive Middleman is for land, houses and estates. D'Orvane Suites is for people who need somewhere to stay.",
};

export type HomeListing = {
  kind: string;
  title: string;
  place: string;
  facts: string;
  price: string;
  image: string;
  href: string;
  sample: boolean;
};

// Later the database picks these: one piece of land, one house and one suite
// from the listings with "On home page" ticked
export const homeListings: HomeListing[] = [
  { kind: "Land", title: "Plots in a planned estate", place: "Benin", facts: "100ft x 100ft", price: "Price on request", image: "/placeholders/estate.webp", href: "/real-estate?type=land", sample: true },
  { kind: "House", title: "Five-bedroom duplex", place: "Lagos", facts: "gated, with balcony", price: "Price on request", image: "/placeholders/house-front.webp", href: "/real-estate?type=house", sample: true },
  { kind: "Suite", title: "Two-bedroom suite", place: "Benin", facts: "sleeps 4", price: "Price on request", image: "/placeholders/lounge.webp", href: "/suites", sample: true },
];

export const questions = [
  {
    question: "What papers should I ask for before I buy land?",
    answer:
      "Ask for the survey plan and the title document, for example a C of O, a Governor's Consent or a deed of assignment. Have a lawyer check them at the state land registry before you pay.",
  },
  {
    question: "Can I see the property before I pay?",
    answer: "Yes. Tell me which one you like and we will agree a day to go and see it together.",
  },
  {
    question: "Why does the website show only the area?",
    answer: "To protect the owner and the property. I share the exact location when we plan your inspection.",
  },
  {
    question: "How do I book a suite?",
    answer: "Send me your dates and the number of guests on WhatsApp. I will tell you what is free and the price for your stay.",
  },
];
