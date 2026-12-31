"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { minerQuotes, quoteHashrate, quoteLabel } from "@/lib/pricing";
import { getReference } from "@/lib/product-reference";

const presets = minerQuotes.filter((q) => q.condition === "New" && getReference(q));
const currency = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export function HostingEstimate({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const [values, setValues] = useState({ count: "1", watts: "3500", rate: "0.04", days: "30", service: "0", setup: "0" });
  const [preset, setPreset] = useState(() => {
    const q = presets.find((item) => item.model === "S21" && item.hashrate === 200);
    return q ? quoteLabel(q) : "";
  });
  type Key = keyof typeof values;
  const fields: Array<[Key, string, string]> = [
    ["count", zh ? "设备数量" : "Machine count", "pcs"],
    ["watts", zh ? "单台功耗" : "Power per machine", "W"],
    ["rate", zh ? "参考电价" : "Electricity rate", "USD/kWh"],
    ["days", zh ? "运行天数" : "Operating days", zh ? "天" : "days"],
    ["service", zh ? "单台每日运维费（选填）" : "Daily service fee per unit (optional)", "USD"],
    ["setup", zh ? "单台一次性费用（选填）" : "One-time fee per unit (optional)", "USD"]
  ];
  const n = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, Number(v)])) as Record<Key, number>;
  const valid = Object.values(values).every((v) => v.trim() !== "") &&
    Object.values(n).every((v) => Number.isFinite(v) && v >= 0) &&
    Number.isInteger(n.count) && n.count >= 1 && n.watts > 0 && n.days > 0;
  const energy = n.count * n.watts / 1000 * 24 * n.days;
  const electricity = energy * n.rate;
  const service = n.count * n.days * n.service;
  const setup = n.count * n.setup;
  const results = [
    [zh ? "用电量" : "Energy", energy.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " kWh"],
    [zh ? "周期电费" : "Electricity", currency(electricity)],
    [zh ? "周期运维费" : "Service fees", currency(service)],
    [zh ? "一次性费用" : "One-time fees", currency(setup)]
  ];
  return <div className="section-shell py-12 md:py-16">
    <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">Cost Estimator</p>
    <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{zh ? "托管费用估算" : "Estimate hosting costs"}</h2>
    <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-400">{zh ? "按连续运行估算电费，可填写额外服务费用。所有数值均可调整。" : "Estimate continuous operation and add any quoted service fees. All inputs are adjustable."}</p>
    <div className="mt-7 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="surface-panel rounded-xl p-5 md:p-6">
        <label className="grid gap-2 text-sm text-stone-300">
          {zh ? "选择矿机规格" : "Miner preset"}
          <select className="control-input" value={preset} onChange={(e) => {
            const selected = e.target.value;
            setPreset(selected);
            const q = presets.find((item) => quoteLabel(item) === selected);
            const ref = q && getReference(q);
            if (ref) setValues((old) => ({ ...old, watts: String(ref.power) }));
          }}>
            <option value="">{zh ? "手动输入功耗" : "Enter power manually"}</option>
            {presets.map((q) => <option key={quoteLabel(q)} value={quoteLabel(q)}>{q.model} {quoteHashrate(q)}</option>)}
          </select>
        </label>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {fields.map(([key, label, unit]) => <label key={key} className="grid gap-2 text-sm text-stone-300">
            {label}
            <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3 focus-within:border-gold-500/60">
              <input className="min-h-11 w-full min-w-0 bg-transparent text-white outline-none" type="number" min={key === "count" ? 1 : 0}
                step={key === "count" ? 1 : "any"} value={values[key]} onChange={(e) => {
                  if (key === "watts") setPreset("");
                  setValues((old) => ({ ...old, [key]: e.target.value }));
                }} />
              <span className="shrink-0 text-xs text-stone-400">{unit}</span>
            </span>
          </label>)}
        </div>
      </div>
      <div className="rounded-xl border border-gold-500/30 bg-gold-500/[0.06] p-5 md:p-6">
        <p className="text-sm font-semibold text-gold-100">{zh ? "预计周期费用" : "Estimated period cost"}</p>
        <p className="mt-3 text-4xl font-semibold text-white" aria-live="polite">{valid ? currency(electricity + service + setup) : "—"}</p>
        <dl className="mt-6 grid gap-3 text-sm">
          {results.map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-white/10 pb-3">
            <dt className="text-stone-400">{label}</dt><dd className="font-semibold text-stone-100">{valid ? value : "—"}</dd>
          </div>)}
        </dl>
        <p className="mt-4 text-xs leading-5 text-stone-400">{zh ? "默认电价和费用为示例。估算未包含押金、运输、税费及其他未填写费用。实际费用以书面报价为准。" : "Default rates and fees are examples. Deposits, shipping, taxes and other unentered costs are excluded. Confirm actual charges in writing."}</p>
      </div>
    </div>
  </div>;
}