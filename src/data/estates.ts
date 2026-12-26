export type PlotState = "free" | "held" | "sold";
export type Estate = {
  name: string;
  city: string;
  size: string;
  stage: string;
  price: string;
  // One letter per plot, row by row: f free, h held, s sold.
  // Leave empty when the layout is not ready, and the page says it is coming soon
  blocks: { size: string; rows: string[] }[];
};

// Samples. Real layouts come from the client's survey plans
export const estates: Estate[] = [
  { name: "Red Roof Estate", city: "Ogun", size: "15 acres", stage: "Roads finished, houses going up", price: "₦3,200,000 per plot", blocks: [{ size: "50ft x 100ft", rows: ["ssshfffffs", "shhfffffff"] }, { size: "50ft x 100ft", rows: ["sfffhfffss", "ffffffhhfs"] }, { size: "100ft x 100ft", rows: ["sffhf", "fffss"] }] },
  { name: "Hillview Gardens", city: "Benin", size: "9 acres", stage: "Roads being opened", price: "₦2,500,000 per plot", blocks: [{ size: "100ft x 100ft", rows: ["fffhf", "ffsff"] }, { size: "50ft x 100ft", rows: ["ffffffhfff", "hhffffffff"] }, { size: "100ft x 100ft", rows: ["fffff", "ffhff"] }] },
  { name: "Palm Grove", city: "Benin", size: "12 acres", stage: "Survey going on", price: "To be announced", blocks: [] },
];
