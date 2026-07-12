import { Styra } from "styra-js";

export const styra = new Styra({
  apiKey: process.env.NEXT_STYRA_API_KEY!,
  mode: "cs", // "cs" = client-side, runs in the browser
  cacheTTL : 60
});