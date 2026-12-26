import type { BrandId } from "@/config/brands";

// Draft words for the services, about and contact sections of each business. Darlington still has to approve them
export const services: Record<BrandId, { icon: string; title: string; text: string }[]> = {
  land: [
    { icon: "plot", title: "Buy land", text: "Plots for a home or a shop, in places we have seen ourselves." },
    { icon: "farm", title: "Acres and farmland", text: "Bigger land for farming, a school or a business." },
    { icon: "map", title: "Estate plots", text: "Choose your own plot on the layout before you come." },
    { icon: "papers", title: "Paper checks", text: "We go through the survey and the title with you, one by one." },
    { icon: "walk", title: "Site visits", text: "We meet at the land and walk it with you." },
    { icon: "sell", title: "Sell your land", text: "Send the location and the papers, and we look for the buyer." },
  ],
  stay: [
    { icon: "bed", title: "Short stays", text: "A night, a weekend or a week, fully furnished." },
    { icon: "calendar", title: "Longer stays", text: "A monthly price for work, a wedding or a visit home." },
    { icon: "key", title: "Homes to rent", text: "Apartments and houses by the year." },
    { icon: "house", title: "Homes to buy", text: "Finished houses, with the papers ready to check." },
  ],
  cars: [
    { icon: "wrench", title: "Bring your mechanic", text: "Test the engine, the body and the road feel." },
    { icon: "papers", title: "See the papers first", text: "Customs and ownership, before you pay." },
    { icon: "calendar", title: "Rent by the day", text: "Or the week, for as long as you need it." },
    { icon: "swap", title: "Sell or swap yours", text: "Send pictures and we look for the next owner." },
  ],
};

export const papers = [
  { title: "Survey plan", text: "Shows the exact size and corners of the land. A registered surveyor draws it." },
  { title: "Deed of assignment", text: "Shows that the seller has passed the land to you." },
  { title: "C of O", text: "The Certificate of Occupancy. The state gives it to the first person it recognises on the land." },
  { title: "Governor's Consent", text: "The state's approval when land that already has a title is sold to somebody new." },
];

export const landQuestions = [
  { question: "Can I pay small small?", answer: "Some owners agree to it. Listings that allow it say \"Can be paid in parts\", and you agree the months before you start." },
  { question: "What will I pay apart from the price?", answer: "It can include a survey, a deed, an agency fee and a legal fee. Ask for the full list in writing before you pay anything." },
  { question: "I live abroad. Can I still buy?", answer: "Yes, but send somebody you trust to stand on the land, and let your own lawyer check the title." },
  { question: "Why is the exact address not shown?", answer: "To protect the owner. You get it when we agree a day for your visit." },
];

export const contact: Record<BrandId, { title: string; text: string; wants: string[]; button: string }> = {
  land: { title: "Tell us the land you want", text: "Your budget and the place are enough to begin.", wants: ["A plot", "Acres or farmland", "A plot in an estate", "To sell my land"], button: "Send on WhatsApp" },
  stay: { title: "Ask for a room or a home", text: "Send your dates, or tell us what you want to buy.", wants: ["A short stay", "A home to rent", "A house to buy", "To list my home"], button: "Send on WhatsApp" },
  cars: { title: "Ask for your car", text: "Tell us the model and your budget.", wants: ["A car to buy", "A car to rent", "To sell my car", "To swap my car"], button: "Send on WhatsApp" },
};
