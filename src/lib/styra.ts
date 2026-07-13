import { Styra } from "styra-js";

export const styra = new Styra({
  apiKey: process.env.NEXT_PUBLIC_STYRA_API_KEY!,
  mode: typeof window === "undefined" ? "ss" : "cs", // Detect browser vs server during build pre-rendering
  cacheTTL : 60
});