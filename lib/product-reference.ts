import type { MinerQuote } from "./pricing";

export function quoteSlug(q: MinerQuote) {
  return [q.model.toLowerCase().replace(/\+/g, "-plus").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), q.hashrate, q.unit.toLowerCase().replace(/[^a-z]/g, ""), q.condition.toLowerCase() || "unconfirmed"].join("-");
}

type Reference = { power: number; efficiency: number; source: string; label: string };
const references: Record<string, Reference> = {
  "S21 200": {
    power: 3500, efficiency: 17.5,
    source: "https://support.bitmain.com/hc/en-us/articles/23794895251609-S21-Specification",
    label: "BITMAIN S21 Specification"
  },
  "S19k Pro 120": {
    power: 2760, efficiency: 23,
    source: "https://support.bitmain.com/hc/en-us/articles/23833956049049-S19K-Pro-Specifications",
    label: "BITMAIN S19K Pro Specifications"
  },
  "S21 XP 270": {
    power: 3645, efficiency: 13.5,
    source: "https://file12.bitmain.com/shop-product-s3/firmware/f9d72f4f-de5c-458d-9a87-72b80ef68229/2024/09/20/12/S21%20XP%20Product%20Manual%20V1.0.10.pdf",
    label: "BITMAIN S21 XP Product Manual"
  },
  "S19 XP Hyd 257": {
    power: 5346, efficiency: 20.8,
    source: "https://file12.bitmain.com/shop-product-s3/firmware/2e6fb903-aa1d-4503-9190-f1bb6b74d6c5/2025/03/20/18/S19%20XP%20Hyd.%20User%20Guide-V1.0.4.pdf",
    label: "BITMAIN S19 XP Hyd. User Guide"
  }
};

export function getReference(q: MinerQuote) {
  return references[`${q.model} ${q.hashrate}`];
}