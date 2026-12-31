"use client";

import { useState } from "react";
import { quoteSlug } from "@/lib/product-reference";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { minerQuotes, quoteCondition, quoteHashrate, quoteLabel, formatUsd } from "@/lib/pricing";

export function PriceList({ locale }: { locale: Locale }) {
  const [search, setSearch] = useState("");
  const [coin, setCoin] = useState("All");
  const [condition, setCondition] = useState("All");
  const zh = locale === "zh";
  const coins = ["All", "BTC", "LTC/DOGE", "ZEC"];
  const conditions = ["All", "New", "Used", "Unconfirmed"];
  const visible = minerQuotes.filter((q) =>
    (q.model.toLowerCase().includes(search.trim().toLowerCase()) || quoteHashrate(q).toLowerCase().includes(search.trim().toLowerCase())) &&
    (coin === "All" || q.coin === coin) &&
    (condition === "All" || (condition === "Unconfirmed" ? !q.condition : q.condition === condition))
  );
  function conditionName(value: string) {
    if (value === "All") return zh ? "全部成色" : "All conditions";
    if (value === "Unconfirmed") return quoteCondition("", locale);
    return quoteCondition(value, locale);
  }
  return (
    <div>
      <label className="mb-5 grid max-w-lg gap-2 text-sm text-stone-300">
        {zh ? "搜索型号或算力" : "Search model or hashrate"}
        <input className="control-input" type="search" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder={zh ? "例如 S21、120" : "e.g. S21, 120"} />
      </label>
      <div className="flex flex-wrap gap-3">
        {coins.map((value) => (
          <button key={value} type="button" onClick={() => setCoin(value)} aria-pressed={coin === value}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold ${coin === value ? "border-gold-500 bg-gold-500/15 text-gold-100" : "border-white/15 text-stone-300"}`}>
            {value === "All" ? (zh ? "全部币种" : "All coins") : value}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {conditions.map((value) => (
          <button key={value} type="button" onClick={() => setCondition(value)} aria-pressed={condition === value}
            className={`rounded-lg border px-3 py-2 text-sm ${condition === value ? "border-gold-500 bg-gold-500/15 text-gold-100" : "border-white/15 text-stone-300"}`}>
            {conditionName(value)}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-stone-400" aria-live="polite">
        {zh ? `共 ${visible.length} 条报价` : `${visible.length} quotes`}
      </p>
      {visible.length === 0 && <button type="button" className="mt-4 text-gold-100 underline" onClick={() => { setSearch(""); setCoin("All"); setCondition("All"); }}>
        {zh ? "没有匹配项，清除筛选" : "No matches. Clear filters"}
      </button>}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((q) => (
          <article key={quoteLabel(q)} className="surface-panel flex flex-col rounded-lg p-5">
            <p className="text-xs font-semibold uppercase text-gold-500">{q.coin} · {quoteCondition(q.condition, locale)}</p>
            <h2 className="mt-2 text-xl font-semibold text-white">{q.model}</h2>
            <p className="mt-3 text-sm text-stone-300">{zh ? "算力" : "Hashrate"} · {quoteHashrate(q)}</p>
            <p className="mt-4 text-2xl font-semibold text-gold-100">{formatUsd(q.priceUsd)} <span className="text-xs text-stone-400">USD</span></p>
            {q.unit === "k" && <p className="mt-2 text-xs text-stone-400">{zh ? "算力单位待确认" : "Hashrate unit to be confirmed"}</p>}
            <Link href={localizedPath(locale, "/products/" + quoteSlug(q))} className="mt-4 text-sm text-gold-100 underline">
              {zh ? "查看规格与报价" : "View specifications and quote"}
            </Link>
            <Link href={`${localizedPath(locale, "/contact")}?from=catalog&product=${encodeURIComponent(quoteLabel(q))}`}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-3 text-sm font-semibold text-black hover:bg-gold-300">
              {zh ? "咨询此报价" : "Request Quote"} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm leading-6 text-stone-400">
        {zh ? "报价以美元展示。库存、运费和质保以书面确认的订单为准。" : "Prices are shown in USD. Availability, shipping and warranty are confirmed in the written quotation."}
      </p>
    </div>
  );
}