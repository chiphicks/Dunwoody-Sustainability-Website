// The sections of the pages that have a drop-down menu. The pages and the menu
// both use these lists, so they always match.
export type Section = { id: string; title: string };

// In alphabetical order by title.
export const BUSINESS_SECTIONS = [
  { id: "food-and-beverage", title: "Food & Beverage", category: "food and beverage" },
  { id: "lawn-care", title: "Lawn care", category: "lawn care" },
  { id: "native-plant-nurseries", title: "Native plant nurseries", category: "native plant nurseries" },
  { id: "pickup-services", title: "Pickup Services", category: "pickup services" },
  { id: "refilleries", title: "Refilleries", category: "refillery" },
  { id: "secondhand", title: "Secondhand", category: "secondhand" },
  { id: "solar", title: "Solar & Batteries", category: "solar" },
] as const;

export const POLICY_SECTIONS = [
  { id: "local", title: "Dunwoody and DeKalb programs and plans" },
  { id: "state", title: "Statewide programs" },
  { id: "national", title: "National programs" },
] as const;

export const OFFICES_SECTION = { id: "government-offices", title: "Local government support" };
