// Addresses of the search-intent pages, kept apart from their content in intents.ts so the router
// can list them without sending every page's text to every visitor. tests/speed.test.ts keeps both lists in step.
export const INTENT_SLUGS = [
  "lorry-on-hire-coimbatore",
  "truck-on-hire-coimbatore",
  "trailer-on-hire-coimbatore",
  "lorry-rent-per-km-coimbatore",
  "mini-truck-eicher-coimbatore",
  "tipper-lorry-coimbatore",
  "full-truck-load-coimbatore",
  "transporters-in-coimbatore",
  "goods-transport-service-coimbatore",
  "factory-goods-transport-coimbatore",
  "machinery-transport-coimbatore",
  "lorry-monthly-contract-coimbatore",
  "construction-material-lorry-coimbatore",
  "transport-contractor-coimbatore",
  "lorry-for-traders-coimbatore",
  "house-shifting-lorry-coimbatore",
] as const;
