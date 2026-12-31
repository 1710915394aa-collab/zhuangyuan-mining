"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { minerQuotes, quoteLabel } from "@/lib/pricing";
import { getReference } from "@/lib/product-reference";

type Inputs = {
  btcPrice: string; difficulty: string; hashrate: string; power: string;
  electricity: string; machinePrice: string; poolFee: string; uptime: string; reward: string;
};

const initial: Inputs = {
  btcPrice: "50000", difficulty: "125", hashrate: "200", power: "3500",
  electricity: "0.04", machinePrice: "550", poolFee: "2", uptime: "100", reward: "3.125"
};
const presets = minerQuotes.filter((q) => getReference(q) && q.condition === "New");
const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);

export function MiningCalculator({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const [v, setV] = useState(initial);
  const [preset, setPreset] = useState(() => {
    const q = presets.find((item) => item.model === "S21" && item.hashrate === 200);
    return q ? quoteLabel(q) : "";
  });
  type MarketKey = "btcPrice" | "difficulty";
  type MarketValue = { value: number; source: string; fetchedAt: string };
  const [market, setMarket] = useState<Partial<Record<MarketKey, MarketValue>>>({});
  const [manual, setManual] = useState<Partial<Record<MarketKey, boolean>>>({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const edited = useRef(new Set<MarketKey>());
  const requestId = useRef(0);
  const invalidateRequests = useCallback(() => { requestId.current += 1; }, []);

  const refreshMarket = useCallback(async (force = false) => {
    const id = ++requestId.current;
    setLoading(true);
    try {
      const response = await fetch("/api/mining-market", { cache: "no-store", signal: AbortSignal.timeout(22000) });
      if (!response.ok) throw new Error("Market data unavailable");
      const data = await response.json() as { price: MarketValue | null; difficulty: MarketValue | null };
      if (id !== requestId.current) return;
      const incoming: Partial<Record<MarketKey, MarketValue>> = {};
      if (data.price && Number.isFinite(data.price.value) && data.price.value > 0) incoming.btcPrice = data.price;
      if (data.difficulty && Number.isFinite(data.difficulty.value) && data.difficulty.value > 0) {
        incoming.difficulty = { ...data.difficulty, value: Number((data.difficulty.value / 1e12).toFixed(3)) };
      }
      if (force) {
        for (const key of ["btcPrice", "difficulty"] as const) {
          if (incoming[key]) edited.current.delete(key);
        }
        setManual((old) => ({
          ...old,
          ...(incoming.btcPrice ? { btcPrice: false } : {}),
          ...(incoming.difficulty ? { difficulty: false } : {})
        }));
      }
      setMarket((old) => ({ ...old, ...incoming }));
      setV((old) => {
        const next = { ...old };
        for (const key of ["btcPrice", "difficulty"] as const) {
          if (incoming[key] && !edited.current.has(key)) next[key] = String(incoming[key]!.value);
        }
        return next;
      });
      setFailed(!incoming.btcPrice || !incoming.difficulty);
    } catch {
      if (id === requestId.current) setFailed(true);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshMarket();
    const timer = window.setInterval(() => { void refreshMarket(); }, 300000);
    return () => { window.clearInterval(timer); invalidateRequests(); };
  }, [refreshMarket, invalidateRequests]);

  function reloadMarket() {
    void refreshMarket(true);
  }

  function updateField(key: keyof Inputs, value: string) {
    if (key === "btcPrice" || key === "difficulty") {
      edited.current.add(key);
      setManual((old) => ({ ...old, [key]: true }));
    }
    if (key === "hashrate" || key === "power" || key === "machinePrice") setPreset("");
    setV((old) => ({ ...old, [key]: value }));
  }
  const fields: Array<[keyof Inputs, string, string]> = [
    ["btcPrice", zh ? "BTC 价格" : "BTC price", "USD"],
    ["difficulty", zh ? "网络难度（万亿）" : "Network difficulty (trillions)", "T"],
    ["hashrate", zh ? "算力" : "Hashrate", "TH/s"],
    ["power", zh ? "功耗" : "Power", "W"],
    ["electricity", zh ? "电价" : "Electricity", "USD/kWh"],
    ["machinePrice", zh ? "设备价格" : "Machine price", "USD"],
    ["poolFee", zh ? "矿池费率" : "Pool fee", "%"],
    ["uptime", zh ? "运行时间比例" : "Uptime", "%"],
    ["reward", zh ? "每块补贴" : "Block subsidy", "BTC"]
  ];
  const n = Object.fromEntries(Object.entries(v).map(([k, val]) => [k, Number(val)])) as Record<keyof Inputs, number>;
  const valid = Object.values(v).every((x) => x.trim() !== "") && Object.values(n).every((x) => Number.isFinite(x) && x >= 0) &&
    n.btcPrice > 0 && n.difficulty > 0 && n.hashrate > 0 && n.power > 0 &&
    n.reward > 0 && n.poolFee <= 100 && n.uptime > 0 && n.uptime <= 100;
  const hours = 24 * n.uptime / 100;
  const btc = valid ? n.hashrate * 1e12 * 86400 / (n.difficulty * 1e12 * 2 ** 32) * n.reward * (1 - n.poolFee / 100) * n.uptime / 100 : 0;
  const revenue = btc * n.btcPrice;
  const cost = n.power / 1000 * hours * n.electricity;
  const profit = revenue - cost;
  const outputs = [
    [zh ? "每日净收益估算" : "Estimated daily net", money(profit)],
    [zh ? "每月净收益估算" : "Estimated 30-day net", money(profit * 30)],
    [zh ? "每日收入（扣矿池费）" : "Daily revenue after pool fee", money(revenue)],
    [zh ? "每日电费" : "Daily electricity cost", money(cost)],
    [zh ? "每日 BTC 产出" : "Daily BTC estimate", btc.toFixed(8)],
    [zh ? "静态回本周期" : "Simple payback", profit > 0 ? Math.ceil(n.machinePrice / profit) + (zh ? " 天" : " days") : (zh ? "无法回本" : "No payback")]
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="surface-panel rounded-lg p-5">
        <div className="mb-5 rounded-lg border border-gold-500/25 bg-gold-500/10 p-4 text-sm text-stone-200" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <strong>{loading ? (zh ? "正在获取网络数据…" : "Fetching network data…") : failed ? (zh ? "部分数据暂不可用" : "Some data is unavailable") : (zh ? "网络数据已获取" : "Network data loaded")}</strong>
            <button type="button" disabled={loading} onClick={reloadMarket} className="rounded-lg border border-gold-500/40 px-3 py-2 text-gold-100 disabled:opacity-50">
              {zh ? "重新获取" : "Refresh data"}
            </button>
          </div>
          <p className="mt-2 text-xs leading-5 text-stone-400">
            {zh ? "价格和难度自动获取，每 5 分钟刷新。可手动修改。未获取的数据使用示例值，仅供试算。" : "Price and difficulty refresh every 5 minutes. You can edit them. Example values are used until data is available."}
          </p>
          {failed && <p className="mt-2 text-xs text-gold-100">{zh ? "请检查网络或手动填写参数。已显示的数据可能是示例或上次获取值。" : "Check your connection or enter values manually. Displayed values may be examples or previously fetched."}</p>}
        </div>
        <label className="grid gap-2 text-sm text-stone-300">
          {zh ? "选择已核实规格的矿机" : "Select a miner with verified specifications"}
          <select className="control-input" value={preset} onChange={(e) => {
            const id = e.target.value;
            setPreset(id);
            const q = presets.find((item) => quoteLabel(item) === id);
            const ref = q && getReference(q);
            if (q && ref) setV((old) => ({ ...old, hashrate: String(q.hashrate), power: String(ref.power), machinePrice: String(q.priceUsd) }));
          }}>
            <option value="">{zh ? "手动输入" : "Manual entry"}</option>
            {presets.map((q) => <option key={quoteLabel(q)} value={quoteLabel(q)}>{quoteLabel(q)}</option>)}
          </select>
        </label>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {fields.map(([key, label, unit]) => (
            <label key={key} className="grid gap-2 text-sm text-stone-300">
              {label}
              <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3">
                <input type="number" min="0" step="any" className="min-h-11 w-full min-w-0 bg-transparent text-white outline-none"
                  value={v[key]} onChange={(e) => updateField(key, e.target.value)} />
                <span className="shrink-0 text-xs text-stone-400">{unit}</span>
              </span>
              {(key === "btcPrice" || key === "difficulty") && <span className="text-xs text-stone-400">
                {manual[key] ? (zh ? "手动输入" : "Manual input") : market[key]
                  ? market[key]!.source + " · " + new Date(market[key]!.fetchedAt).toLocaleTimeString()
                  : (zh ? "示例值" : "Example value")}
              </span>}
            </label>
          ))}
        </div>
      </div>
      <div>
        {(!market.btcPrice && !manual.btcPrice || !market.difficulty && !manual.difficulty) &&
          <p className="mb-4 rounded-lg border border-gold-500/30 bg-gold-500/10 p-3 text-sm text-gold-100">
            {zh ? "以下结果包含示例参数，仅供试算。" : "Results include example inputs for demonstration."}
          </p>}
        {valid ? <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
          {outputs.map(([label, value]) => <div key={label} className="surface-panel rounded-lg p-5">
            <p className="text-sm text-stone-400">{label}</p><p className="mt-2 text-2xl font-semibold text-white">{value}</p>
          </div>)}
        </div> : <p className="surface-panel rounded-lg p-5 text-stone-300">{zh ? "请输入 BTC 价格和网络难度以计算。请检查其余参数的范围。" : "Enter BTC price and network difficulty to calculate. Check the ranges of the other inputs."}</p>}
        <div className="mt-4 rounded-lg border border-gold-500/25 bg-gold-500/10 p-5 text-sm leading-6 text-gold-50">
          <p>{zh ? "估算按算力、难度、区块补贴、矿池费率及运行比例计算。电费仅计运行时长，未计维护、交易费收入、运输和其他成本。回本周期假设参数不变。" : "Estimates use hashrate, difficulty, block subsidy, pool fee and uptime. Electricity covers running hours. Maintenance, transaction-fee revenue, shipping and other costs are excluded. Payback assumes constant inputs."}</p>
          <p className="mt-3">{zh ? "查询参数" : "Reference data"} · <a className="underline" href="https://mempool.space/graphs/mining/hashrate" target="_blank" rel="noreferrer">mempool.space</a> · <a className="underline" href="https://developer.bitcoin.org/devguide/mining.html" target="_blank" rel="noreferrer">Bitcoin Developer Guide</a></p>
        </div>
      </div>
    </div>
  );
}
