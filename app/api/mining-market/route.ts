import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type MarketValue = { value: number; source: string; fetchedAt: string };
type MarketData = { price: MarketValue | null; difficulty: MarketValue | null };
let cached: { at: number; data: MarketData } | undefined;

async function readJson(url: string): Promise<unknown> {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error("Market data unavailable");
  return response.json();
}

function positive(value: unknown): number {
  const n = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(n) || n <= 0) throw new Error("Invalid market value");
  return n;
}

async function getPrice(): Promise<MarketValue | null> {
  try {
    const data = await readJson("https://mempool.space/api/v1/prices") as { USD?: unknown };
    return { value: positive(data.USD), source: "mempool.space", fetchedAt: new Date().toISOString() };
  } catch {
    try {
      const data = await readJson("https://api.coinbase.com/v2/prices/BTC-USD/spot") as { data?: { amount?: unknown } };
      return { value: positive(data.data?.amount), source: "Coinbase", fetchedAt: new Date().toISOString() };
    } catch { return null; }
  }
}

async function getDifficulty(): Promise<MarketValue | null> {
  try {
    const data = await readJson("https://blockstream.info/api/blocks") as Array<{ difficulty?: unknown }>;
    return { value: positive(data[0]?.difficulty), source: "Blockstream", fetchedAt: new Date().toISOString() };
  } catch {
    try {
      const data = await readJson("https://mempool.space/api/v1/mining/difficulty-adjustments/1m") as unknown[][];
      const latest = [...data].sort((a, b) => Number(b[1]) - Number(a[1]))[0];
      return { value: positive(latest?.[2]), source: "mempool.space", fetchedAt: new Date().toISOString() };
    } catch { return null; }
  }
}

export async function GET() {
  if (cached && Date.now() - cached.at < 60000) {
    return NextResponse.json(cached.data, { headers: { "Cache-Control": "no-store" } });
  }
  const [price, difficulty] = await Promise.all([getPrice(), getDifficulty()]);
  const data = { price, difficulty };
  if (price && difficulty) cached = { at: Date.now(), data };
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
}