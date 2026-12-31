import priceData from "./miner-prices.json";
import type { Locale } from "./i18n";

export type MinerQuote = {
  coin: string;
  condition: string;
  model: string;
  hashrate: number;
  unit: string;
  priceUsd: number;
};

export const minerQuotes: MinerQuote[] = priceData;

export function quoteHashrate(quote: MinerQuote) {
  return quote.unit === "k" ? `${quote.hashrate}k` : `${quote.hashrate} ${quote.unit}`;
}

export function quoteCondition(condition: string, locale: Locale) {
  if (condition === "New") return locale === "zh" ? "全新" : "New";
  if (condition === "Used") return locale === "zh" ? "二手" : "Used";
  return locale === "zh" ? "成色待确认" : "Condition to confirm";
}

export function quoteLabel(quote: MinerQuote) {
  return `${quote.model} ${quoteHashrate(quote)} · ${quote.condition || "Condition to confirm"}`;
}

export function formatUsd(price: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}

export const featuredQuotes = [
  ["S21", 200],
  ["S19k Pro", 120],
  ["S21 XP", 270],
  ["A15 Pro", 218]
].flatMap(([model, hashrate]) => {
  const quote = minerQuotes.find((item) => item.model === model && item.hashrate === hashrate && item.condition === "New");
  return quote ? [quote] : [];
});