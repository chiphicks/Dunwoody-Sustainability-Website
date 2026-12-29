// The sections of the pages that have a drop-down menu. The pages and the menu
// both use these lists, so they always match.
export type Section = { id: string; title: string };

export const BUSINESS_SECTIONS = [
  { id: "refilleries", title: "Refilleries", category: "refillery" },
  { id: "sustainable-goods", title: "Sustainable goods", category: "sustainable goods" },
  { id: "coffee-and-restaurants", title: "Coffee & restaurants", category: "coffee and restaurants" },
  { id: "secondhand", title: "Secondhand", category: "secondhand" },
  { id: "solar", title: "Solar & Batteries", category: "solar" },
  { id: "lawn-care", title: "Lawn care", category: "lawn care" },
  { id: "native-plant-nurseries", title: "Native plant nurseries", category: "native plant nurseries" },
] as const;

export const POLICY_SECTIONS = [
  { id: "local", title: "Local programs" },
  { id: "state", title: "Statewide programs" },
  { id: "national", title: "National programs" },
] as const;

export const OFFICES_SECTION = { id: "government-offices", title: "Local government support" };
