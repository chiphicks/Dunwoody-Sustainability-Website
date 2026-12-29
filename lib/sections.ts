// The sections of the pages that have a drop-down menu. The pages and the menu
// both use these lists, so they always match.
export type Section = { id: string; title: string };

export const BUSINESS_SECTIONS = [
  { id: "refilleries", title: "Refilleries", category: "refillery" },
  { id: "sustainable-goods", title: "Sustainable goods", category: "sustainable goods" },
  { id: "secondhand", title: "Secondhand", category: "secondhand" },
  { id: "solar", title: "Solar", category: "solar" },
  { id: "regenerative-landscaping", title: "Regenerative landscaping", category: "regenerative landscaping" },
  { id: "native-plant-nurseries", title: "Native plant nurseries", category: "native plant nurseries" },
] as const;

export const POLICY_SECTIONS = [
  { id: "local", title: "Local programs", area: "Dunwoody and DeKalb County" },
  { id: "state", title: "Statewide programs", area: "Georgia" },
  { id: "national", title: "National programs", area: "United States" },
] as const;

export const OFFICES_SECTION = { id: "government-offices", title: "Local government support" };
